import { models as defaultModels } from "./models.js";
import { promptTemplates } from "./prompts.js";

// DOM Elements
const modelSelect = document.getElementById("modelSelect");
const modelComboBtn = document.getElementById("modelComboBtn");
const modelComboPanel = document.getElementById("modelComboPanel");
const modelSearchInner = document.getElementById("modelSearchInner");
const modelComboList = document.getElementById("modelComboList");
const templateSelect = document.getElementById("templateSelect");
const templateComboBtn = document.getElementById("templateComboBtn");
const templateComboPanel = document.getElementById("templateComboPanel");
const templateSearchInner = document.getElementById("templateSearchInner");
const templateComboList = document.getElementById("templateComboList");
const templateVars = document.getElementById("templateVars");
const insertTemplateBtn = document.getElementById("insertTemplateBtn");
const streamToggle = document.getElementById("streamToggle");
const userNameInput = document.getElementById("userNameInput");
const assistantNameInput = document.getElementById("assistantNameInput");
const messagesDiv = document.getElementById("messages");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const newChatBtn = document.getElementById("newChatBtn");
const historyList = document.getElementById("historyList");

// State
let conversationHistory = [];
let loadingBarEl = null;
let conversations = []; // [{id, title, model, userName, assistantName, messages: [{role, content}], updatedAt}]
let activeConversationId = null;
let remoteModels = [];
let customModels = [];

// Storage helpers
const STORAGE_KEY = 'puterChat.conversations.v1';
const STORAGE_ACTIVE = 'puterChat.active.v1';
const STORAGE_MODELS = 'puterChat.customModels.v1';
const STORAGE_STREAM = 'puterChat.stream.v1';

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    conversations = raw ? JSON.parse(raw) : [];
    activeConversationId = localStorage.getItem(STORAGE_ACTIVE);
  } catch (e) {
    console.warn('[PuterChat] Failed to load storage:', e);
    conversations = [];
    activeConversationId = null;
  }
}

function saveToStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
    if (activeConversationId) localStorage.setItem(STORAGE_ACTIVE, activeConversationId);
  } catch (e) {
    console.warn('[PuterChat] Failed to save storage:', e);
  }
}

function loadCustomModels() {
  try {
    const raw = localStorage.getItem(STORAGE_MODELS);
    customModels = raw ? JSON.parse(raw) : [];
  } catch (e) {
    customModels = [];
  }
}

function saveCustomModels() {
  try {
    localStorage.setItem(STORAGE_MODELS, JSON.stringify(customModels));
  } catch (e) {
    // ignore
  }
}

function getAllModels() {
  // Merge by id, priority: custom > remote > default
  const map = new Map();
  [...defaultModels].forEach(m => { if (!map.has(m.id)) map.set(m.id, m); });
  [...remoteModels].forEach(m => { map.set(m.id, m); });
  [...customModels].forEach(m => { map.set(m.id, m); });
  return Array.from(map.values());
}

function getModelById(id) {
  return getAllModels().find(m => m.id === id);
}

function normalizeModels(list) {
  if (!list) return [];
  // Accept either array of strings, array of objects, or object {models: [...]}
  if (Array.isArray(list)) {
    return list.map((m) => {
      if (typeof m === 'string') {
        return { id: m, name: m };
      } else if (m && typeof m === 'object') {
        return { id: m.id || m.name || '', name: m.name || m.id || '' };
      }
      return null;
    }).filter(Boolean).filter(m => m.id);
  }
  if (list && Array.isArray(list.models)) {
    return list.models.map((m) => {
      if (typeof m === 'string') return { id: m, name: m };
      if (m && typeof m === 'object') return { id: m.id || m.name || '', name: m.name || m.id || '' };
      return null;
    }).filter(Boolean).filter(m => m.id);
  }
  return [];
}

async function loadModels() {
  loadCustomModels();
  try {
    const res = await fetch('./models.json', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      remoteModels = normalizeModels(data);
    }
  } catch (e) {
    // ignore if models.json not present
  }
  renderModels(modelSearchInner?.value || '');
}

function renderModels(filterTerm = '') {
  const prev = modelSelect.value;
  modelSelect.innerHTML = '';
  const all = getAllModels();
  const term = (filterTerm || '').toLowerCase();
  const filtered = all.filter(m =>
    !term || m.id.toLowerCase().includes(term) || (m.name||'').toLowerCase().includes(term)
  );
  filtered.forEach((m) => {
    const opt = document.createElement("option");
    opt.value = m.id;
    opt.textContent = m.name || m.id;
    modelSelect.appendChild(opt);
  });
  // Preserve selection if still available
  if (filtered.some(m => m.id === prev)) {
    modelSelect.value = prev;
  } else if (filtered.length) {
    modelSelect.value = filtered[0].id;
  }

  // Also render into the combo list
  modelComboList.innerHTML = '';
  filtered.forEach((m) => {
    const item = document.createElement('div');
    item.className = 'combo-item';
    item.textContent = m.name || m.id;
    item.onclick = () => {
      modelSelect.value = m.id;
      modelComboBtn.textContent = m.name || m.id;
      closeAllCombos();
      // Update assistant name default preview if empty
      const model = getModelById(m.id);
      if (!assistantNameInput.value.trim() && model) {
        // no-op; name is resolved dynamically when sending
      }
    };
    modelComboList.appendChild(item);
  });
  // Update button label
  const selectedModelObj = getModelById(modelSelect.value);
  modelComboBtn.textContent = selectedModelObj ? (selectedModelObj.name || selectedModelObj.id) : 'Select model';
}

function renderTemplates(filterTerm = '') {
  const prev = templateSelect.value;
  templateSelect.innerHTML = '';
  const defaultOpt = document.createElement("option");
  defaultOpt.value = "";
  defaultOpt.textContent = "Select a template...";
  templateSelect.appendChild(defaultOpt);
  const term = (filterTerm || '').toLowerCase();
  promptTemplates
    .filter(t => !term || t.title.toLowerCase().includes(term) || t.id.toLowerCase().includes(term))
    .forEach((p) => {
      const opt = document.createElement("option");
      opt.value = p.id;
      opt.textContent = p.title;
      templateSelect.appendChild(opt);
    });
  templateSelect.value = prev || '';

  // Render into combo list
  templateComboList.innerHTML = '';
  const filtered = promptTemplates.filter(t => !term || t.title.toLowerCase().includes(term) || t.id.toLowerCase().includes(term));
  filtered.forEach(p => {
    const item = document.createElement('div');
    item.className = 'combo-item';
    item.textContent = p.title;
    item.onclick = () => {
      templateSelect.value = p.id;
      templateComboBtn.textContent = p.title;
      closeAllCombos();
      // Trigger change to render variables
      templateSelect.onchange && templateSelect.onchange();
    };
    templateComboList.appendChild(item);
  });
  // Button label
  if (prev) {
    const t = promptTemplates.find(x => x.id === prev);
    templateComboBtn.textContent = t ? t.title : 'Select template';
  } else {
    templateComboBtn.textContent = 'Select template';
  }
}

function renderHistory() {
  historyList.innerHTML = '';
  const sorted = [...conversations].sort((a,b) => (b.updatedAt||0) - (a.updatedAt||0));
  sorted.forEach(conv => {
    const item = document.createElement('div');
    item.className = 'history-item' + (conv.id === activeConversationId ? ' active' : '');
    item.title = conv.title || '(untitled)';

    const titleSpan = document.createElement('div');
    titleSpan.className = 'history-title';
    titleSpan.textContent = conv.title || '(untitled)';

    const actions = document.createElement('div');
    actions.className = 'history-actions';

    const renameBtn = document.createElement('button');
    renameBtn.className = 'icon-btn';
    renameBtn.textContent = 'Rename';
    renameBtn.title = 'Rename chat';
    renameBtn.onclick = (e) => {
      e.stopPropagation();
      const newTitle = prompt('Rename chat:', conv.title || '');
      if (newTitle !== null) {
        conv.title = (newTitle || '').trim() || conv.title || 'Untitled';
        conv.updatedAt = Date.now();
        saveToStorage();
        renderHistory();
      }
    };

    const delBtn = document.createElement('button');
    delBtn.className = 'icon-btn';
    delBtn.textContent = 'Delete';
    delBtn.title = 'Delete chat';
    delBtn.onclick = (e) => {
      e.stopPropagation();
      if (!confirm('Delete this chat? This cannot be undone.')) return;
      const idx = conversations.findIndex(c => c.id === conv.id);
      if (idx !== -1) {
        conversations.splice(idx, 1);
        if (activeConversationId === conv.id) {
          activeConversationId = null;
          messagesDiv.innerHTML = '';
          conversationHistory = [];
          userInput.value = '';
          autoResizeTextarea();
        }
        saveToStorage();
        renderHistory();
      }
    };

    actions.appendChild(renameBtn);
    actions.appendChild(delBtn);

    item.appendChild(titleSpan);
    item.appendChild(actions);

    item.onclick = () => {
      setActiveConversation(conv.id);
      loadConversation(conv.id);
    };

    historyList.appendChild(item);
  });
}

function setActiveConversation(id) {
  activeConversationId = id;
  localStorage.setItem(STORAGE_ACTIVE, id);
  renderHistory();
}

function createConversation(initialUserMessage) {
  const id = 'c_' + Math.random().toString(36).slice(2,10);
  const title = (initialUserMessage || 'New chat').replace(/\s+/g, ' ').slice(0, 60);
  const modelId = modelSelect.value;
  const model = getModelById(modelId);

  const conv = {
    id,
    title,
    model: modelId,
    userName: userNameInput.value?.trim() || 'You',
    assistantName: assistantNameInput.value?.trim() || (model ? model.name : 'Assistant'),
    messages: [],
    updatedAt: Date.now()
  };
  conversations.push(conv);
  setActiveConversation(id);
  saveToStorage();
  return conv;
}

function loadConversation(id) {
  const conv = conversations.find(c=>c.id===id);
  if (!conv) return;
  // Restore UI state
  modelSelect.value = conv.model;
  userNameInput.value = conv.userName;
  assistantNameInput.value = conv.assistantName || '';
  // Restore messages
  messagesDiv.innerHTML = '';
  conversationHistory = [];
  conv.messages.forEach(m => {
    addMessage(m.role === 'assistant' ? 'ai' : 'user', m.content);
    conversationHistory.push({ role: m.role, content: m.content });
  });
}

function updateActiveConversationMeta() {
  const conv = conversations.find(c=>c.id===activeConversationId);
  if (!conv) return;
  conv.model = modelSelect.value;
  conv.userName = userNameInput.value?.trim() || 'You';
  const model = getModelById(conv.model);
  conv.assistantName = assistantNameInput.value?.trim() || (model ? model.name : 'Assistant');
}

// Auto-resize textarea based on content
function autoResizeTextarea() {
  userInput.style.height = 'auto';
  userInput.style.height = (userInput.scrollHeight) + 'px';
  
  // Limit max height
  const maxHeight = 200; // 200px max height
  if (userInput.scrollHeight > maxHeight) {
    userInput.style.overflowY = 'auto';
    userInput.style.height = maxHeight + 'px';
  } else {
    userInput.style.overflowY = 'hidden';
  }
}

// Initialize the app
function closeAllCombos() {
  modelComboPanel.classList.remove('open');
  templateComboPanel.classList.remove('open');
}

function init() {
  loadFromStorage();
  // Load models from defaults, models.json, and custom
  loadModels();

  // Render templates
  renderTemplates('');
  
  // Focus input on load
  userInput.focus();
  
  // Auto-resize textarea when content changes
  userInput.addEventListener('input', autoResizeTextarea);
  
  // Initial resize
  autoResizeTextarea();

  // Initialize default names
  userNameInput.value = userNameInput.value || 'You';

  // If there is an active conversation, load it; else render history only
  renderHistory();
  if (activeConversationId) {
    loadConversation(activeConversationId);
  }

  // Wire combo open/close
  modelComboBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = modelComboPanel.classList.contains('open');
    closeAllCombos();
    if (!isOpen) modelComboPanel.classList.add('open');
  });
  templateComboBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = templateComboPanel.classList.contains('open');
    closeAllCombos();
    if (!isOpen) templateComboPanel.classList.add('open');
  });
  document.addEventListener('click', closeAllCombos);

  // Inner search boxes
  modelSearchInner.addEventListener('input', () => renderModels(modelSearchInner.value));
  templateSearchInner.addEventListener('input', () => renderTemplates(templateSearchInner.value));

  // Load and persist stream preference
  try {
    const savedStream = localStorage.getItem(STORAGE_STREAM);
    if (savedStream !== null && typeof savedStream !== 'undefined') {
      streamToggle.checked = savedStream === '1';
    }
  } catch {}
  streamToggle.addEventListener('change', () => {
    try { localStorage.setItem(STORAGE_STREAM, streamToggle.checked ? '1' : '0'); } catch {}
  });
}

// Start the app
init();

// Add a message to the chat
function addMessage(role, content) {
  const wrapper = document.createElement("div");
  wrapper.className = `message ${role}`;

  // Determine display name
  const modelId = modelSelect.value;
  const model = getModelById(modelId);
  const defaultAssistantName = model ? model.name : 'Assistant';
  const displayName = role === 'user'
    ? (userNameInput.value?.trim() || 'You')
    : (assistantNameInput.value?.trim() || defaultAssistantName);

  const meta = document.createElement('div');
  meta.className = 'meta';
  meta.textContent = displayName;

  const contentEl = document.createElement('div');
  contentEl.className = 'content';
  contentEl.textContent = content;

  wrapper.appendChild(meta);
  wrapper.appendChild(contentEl);
  messagesDiv.appendChild(wrapper);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

// Show/hide a subtle loading bar in the messages area
function setMessagesLoading(loading) {
  if (loading) {
    if (!loadingBarEl) {
      loadingBarEl = document.createElement('div');
      loadingBarEl.style.position = 'sticky';
      loadingBarEl.style.top = '0';
      loadingBarEl.style.left = '0';
      loadingBarEl.style.right = '0';
      loadingBarEl.style.height = '3px';
      loadingBarEl.style.background = 'linear-gradient(90deg, rgba(74,108,247,0) 0%, rgba(74,108,247,0.8) 50%, rgba(74,108,247,0) 100%)';
      loadingBarEl.style.animation = 'loadingSlide 1s linear infinite';
      loadingBarEl.style.borderRadius = '2px';
      const style = document.createElement('style');
      style.textContent = `@keyframes loadingSlide { from { background-position: 0 0; } to { background-position: 200% 0; } }`;
      document.head.appendChild(style);
      messagesDiv.prepend(loadingBarEl);
    }
  } else if (loadingBarEl) {
    loadingBarEl.remove();
    loadingBarEl = null;
  }
}

// Handle sending a message
async function sendMessage() {
  const message = userInput.value.trim();
  if (!message) return;

  // Create conversation on first message if none active
  if (!activeConversationId) {
    const conv = createConversation(message);
    console.log('[PuterChat] Created conversation', conv.id);
  }

  updateActiveConversationMeta();

  // Add user message to chat
  addMessage('user', message);
  
  // Add to conversation history
  conversationHistory.push({ role: 'user', content: message });
  // Persist to storage
  const convU = conversations.find(c=>c.id===activeConversationId);
  if (convU) {
    convU.messages.push({ role: 'user', content: message });
    convU.updatedAt = Date.now();
    convU.title = convU.title || message.slice(0,60);
    saveToStorage();
    renderHistory();
  }
  
  // Clear input
  userInput.value = '';
  autoResizeTextarea();
  
  // Show typing indicator
  const typingIndicator = document.createElement("div");
  typingIndicator.className = "message ai typing";
  typingIndicator.textContent = "...";
  messagesDiv.appendChild(typingIndicator);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
  setMessagesLoading(true);
  
  try {
    // Get the selected model
    const selectedModel = modelSelect.value;
    console.log('[PuterChat] Sending messages to model:', selectedModel, conversationHistory);

    // Decide streaming mode via UI toggle
    const useStream = !!(streamToggle && streamToggle.checked);

    if (useStream) {
      const streamResp = await puter.ai.chat(conversationHistory, { model: selectedModel, stream: true });

      // Replace typing indicator with a real AI message container we can update
      messagesDiv.removeChild(typingIndicator);
      const aiWrapper = document.createElement('div');
      aiWrapper.className = 'message ai';
      const meta = document.createElement('div');
      meta.className = 'meta';
      const modelObj = getModelById(selectedModel);
      const displayName = assistantNameInput.value?.trim() || (modelObj ? (modelObj.name || modelObj.id) : 'Assistant');
      meta.textContent = displayName;
      const contentEl = document.createElement('div');
      contentEl.className = 'content';
      aiWrapper.appendChild(meta);
      aiWrapper.appendChild(contentEl);
      messagesDiv.appendChild(aiWrapper);
      messagesDiv.scrollTop = messagesDiv.scrollHeight;

      let fullText = '';
      try {
        for await (const part of streamResp) {
          const chunk = part?.text ?? '';
          if (chunk) {
            fullText += chunk;
            contentEl.textContent = fullText;
            messagesDiv.scrollTop = messagesDiv.scrollHeight;
          }
        }
      } finally {
        setMessagesLoading(false);
      }

      // Persist and history
      conversationHistory.push({ role: 'assistant', content: fullText });
      console.log('[PuterChat] Model response (streamed):', fullText);
      const convA = conversations.find(c=>c.id===activeConversationId);
      if (convA) {
        convA.messages.push({ role: 'assistant', content: fullText });
        convA.updatedAt = Date.now();
        saveToStorage();
        renderHistory();
      }
    } else {
      // Non-streaming path
      const completion = await puter.ai.chat(conversationHistory, { model: selectedModel, stream: false });
      messagesDiv.removeChild(typingIndicator);
      setMessagesLoading(false);
      const text = (completion && completion.message && typeof completion.message.content === 'string')
        ? completion.message.content
        : (typeof completion === 'string' ? completion : JSON.stringify(completion));
      addMessage('ai', text);
      conversationHistory.push({ role: 'assistant', content: text });
      console.log('[PuterChat] Model response:', text);
      const convA = conversations.find(c=>c.id===activeConversationId);
      if (convA) {
        convA.messages.push({ role: 'assistant', content: text });
        convA.updatedAt = Date.now();
        saveToStorage();
        renderHistory();
      }
    }

  } catch (error) {
    console.error('PuterChat Error:', error);
    try { messagesDiv.removeChild(typingIndicator); } catch {}
    setMessagesLoading(false);
    const errText = (error && typeof error.message === 'string')
      ? error.message
      : (typeof error === 'string' ? error : (function(){ try { return JSON.stringify(error); } catch { return String(error); } })());
    addMessage('ai', `Error: ${errText}`);
  }
}

// Handle template selection
templateSelect.onchange = () => {
  templateVars.innerHTML = '';
  const selected = promptTemplates.find((p) => p.id === templateSelect.value);
  if (selected) {
    userInput.placeholder = selected.template;
    // Build inputs for placeholders
    (selected.placeholders || []).forEach(ph => {
      const wrapper = document.createElement('div');
      const label = document.createElement('label');
      label.textContent = ph;
      label.style.fontSize = '12px';
      label.style.opacity = '.8';
      label.style.padding = '0 8px';
      const input = document.createElement('input');
      input.type = 'text';
      input.dataset.placeholder = ph;
      input.placeholder = ph;
      wrapper.appendChild(label);
      wrapper.appendChild(input);
      templateVars.appendChild(wrapper);
    });
  } else {
    userInput.placeholder = "Type your message...";
  }
};

// Insert the template with filled variables into the input box
insertTemplateBtn.onclick = () => {
  const selected = promptTemplates.find((p) => p.id === templateSelect.value);
  if (!selected) return;
  let text = selected.template;
  const inputs = templateVars.querySelectorAll('input[data-placeholder]');
  inputs.forEach(input => {
    const ph = input.dataset.placeholder;
    // Replace all occurrences of a placeholder
    const re = new RegExp(`<${ph}>`, 'g');
    text = text.replace(re, input.value || `<${ph}>`);
  });
  userInput.value = text;
  autoResizeTextarea();
  userInput.focus();
};

// Event listeners
sendBtn.onclick = sendMessage;

userInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

newChatBtn.onclick = () => {
  conversationHistory = [];
  messagesDiv.innerHTML = '';
  userInput.value = '';
  autoResizeTextarea();
  activeConversationId = null;
  saveToStorage();
  renderHistory();
};
