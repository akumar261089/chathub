# ChatHub — AI Chat Application (puter.js)

A modern, responsive chat application that integrates with puter.js AI models. This application allows users to chat with different AI models and use customizable prompt templates.

## Features

- **Modern UI with sidebars**: Left sidebar for models/templates. Right sidebar for chat history.
- **Searchable selectors**: In-panel searchable lists for models and prompt templates.
- **Prompt templates with variables**: Pick a template, fill variables, insert into the editor.
- **Customizable names**: Set your display name and assistant/model name.
- **Streaming toggle**: Switch between streaming responses and single-shot replies.
- **Persistent history**: Conversations saved in localStorage with **rename** and **delete** actions.
- **Model sources**: Defaults from `models.js`, extended by `models.json`, and (optionally) custom models via localStorage.
- **Branding**: ChatHub logo and favicon (PNG/SVG).
- **Responsive**: Works well on desktop and mobile.
- **Console logs**: Outgoing prompts and responses are logged for debugging.

## Getting Started

1. Open with a local server (recommended for ES modules):
   - Python: `py -m http.server 5500` (or `python -m http.server 5500`) then open http://127.0.0.1:5500/
   - Node: `npx http-server -p 5500` then open http://127.0.0.1:5500/
   - Or double-click `index.html` (some browsers may block module imports via file://)
2. Select a model using the Model combobox (top-left). Use the search box inside the panel to filter.
3. (Optional) Pick a prompt template. Fill variables under "Template Variables" and click "Insert Template".
4. Type your message and press Enter or click Send. Use the "Stream responses" toggle to switch modes.
5. Use the right sidebar History to reopen, rename, or delete a conversation.

## Project Structure

- `index.html` — Main UI layout, styles, and includes
- `app.js` — Core logic: chat flow, streaming, history, searchable selectors
- `models.js` — Default model list (baseline)
- `models.json` — Optional external models list, merged at runtime
- `prompts.js` — Prompt templates with placeholders
- `logo.png` / `logo.svg` — Branding image and favicon

## Customization

### Models (defaults and external)
- Edit `models.js` to adjust default models:

```javascript
export const models = [
  { id: "gpt-5-nano", name: "GPT-5 Nano" },
  // ...
];
```

- Provide a `models.json` to extend/override available models. Supported formats:
  - Array of strings:
    ```json
    ["gpt-5", "gpt-4o", "claude-sonnet-4"]
    ```
  - Array of objects:
    ```json
    [{"id":"gpt-5","name":"GPT-5"},{"id":"gpt-4o","name":"GPT-4 Omni"}]
    ```
  - Object with `models` key:
    ```json
    { "models": ["gpt-5", "gpt-4o"] }
    ```

Merging priority at runtime: `models.js` (defaults) < `models.json` (external) < custom models from localStorage (if present).

### Prompt Templates
Edit `prompts.js` to add or modify prompt templates. Each template includes a `template` string and an array of `placeholders` which generate input fields in the UI.

### Adding New Prompt Templates
Edit `prompts.js` to add or modify prompt templates:

```javascript
export const promptTemplates = [
  {
    id: "template-id",
    title: "Template Title",
    template: "Template with {placeholders}",
    placeholders: ["placeholder1", "placeholder2"]
  },
  // Add more templates here
];
```

## Using ChatHub

- **Streaming**: Toggle via "Stream responses" in the left sidebar.
- **History**: Items appear on the right. Click to load; use Rename/Delete to manage.
- **Names**: Configure your display name and assistant name under "Names".
- **Debugging**: Open DevTools console to see logs of prompts and responses.

## Dependencies

- [puter.js](https://js.puter.com/) - JavaScript SDK for Puter AI services

## License

This project is open source and available under the [MIT License](LICENSE).
