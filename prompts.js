export const promptTemplates = [
  {
    id: "expert",
    title: "Expert in a Topic",
    template:
      "You are an expert in <topic>. Explain it in simple terms suitable for <audience>.",
    placeholders: ["topic", "audience"],
  },
  {
    id: "translator",
    title: "Language Translator",
    template: "Translate the following text into <language>:\n\n<text>",
    placeholders: ["language", "text"],
  },
  {
    id: "teacher",
    title: "Act as Teacher",
    template:
      "You are a teacher. Explain <concept> step by step, with an example for <audience>.",
    placeholders: ["concept", "audience"],
  },
  {
    id: "summarizer",
    title: "Summarizer",
    template: "Summarize the following content into <format>:\n\n<content>",
    placeholders: ["format", "content"],
  },
  {
    id: "coach",
    title: "Personal Coach",
    template:
      "Act as my personal coach. I want to improve in <skill>. Give me a daily plan for <days> days.",
    placeholders: ["skill", "days"],
  },
  {
    id: "business_advisor",
    title: "Business Advisor",
    template:
      "You are a business consultant. Provide strategies for improving <aspect> of my business.",
    placeholders: ["aspect"],
  },
  {
    id: "project_manager",
    title: "Project Manager",
    template:
      "You are a project manager. Break down the steps required to complete the project <project_name> on time.",
    placeholders: ["project_name"],
  },
  {
    id: "content_creator",
    title: "Content Creator",
    template:
      "You are a content creator. Generate a 7-day content calendar for a <type_of_business> business.",
    placeholders: ["type_of_business"],
  },
  {
    id: "analyst",
    title: "Market Analyst",
    template:
      "You are a market analyst. Provide an overview of the current trends in the <industry> industry.",
    placeholders: ["industry"],
  },
  {
    id: "email_writer",
    title: "Email Writer",
    template:
      "Write a professional email to <recipient> requesting <action> in a polite and clear manner.",
    placeholders: ["recipient", "action"],
  },
  {
    id: "sales_pitch",
    title: "Sales Pitch",
    template:
      "Write a compelling sales pitch for <product/service> targeted at <audience>.",
    placeholders: ["product/service", "audience"],
  },
  {
    id: "editor",
    title: "Proofreader & Editor",
    template:
      "You are a professional editor. Review the following text for grammatical errors and improve its readability:\n\n<text>",
    placeholders: ["text"],
  },
  {
    id: "web_developer",
    title: "Web Developer",
    template:
      "You are a web developer. Explain how to create a <specific_website_feature> in <programming_language>.",
    placeholders: ["specific_website_feature", "programming_language"],
  },
  {
    id: "financial_advisor",
    title: "Financial Advisor",
    template:
      "You are a financial advisor. Suggest an investment strategy for someone with <amount_of_capital> to invest.",
    placeholders: ["amount_of_capital"],
  },
  {
    id: "branding_expert",
    title: "Branding Expert",
    template:
      "You are a branding expert. Suggest a brand identity for a <type_of_business> business.",
    placeholders: ["type_of_business"],
  },
  {
    id: "resume_builder",
    title: "Resume Builder",
    template:
      "You are a resume expert. Write a resume summary for someone with experience in <industry> applying for <job_title>.",
    placeholders: ["industry", "job_title"],
  },
  {
    id: "time_manager",
    title: "Time Management Expert",
    template:
      "You are a time management expert. Provide a daily schedule for someone working in <profession> with <hours> hours available for work.",
    placeholders: ["profession", "hours"],
  },
  {
    id: "social_media_strategist",
    title: "Social Media Strategist",
    template:
      "You are a social media strategist. Create a social media strategy for a <type_of_business> targeting <audience> on platforms like <platforms>.",
    placeholders: ["type_of_business", "audience", "platforms"],
  },
  {
    id: "legal_advisor",
    title: "Legal Advisor",
    template:
      "You are a legal advisor. Explain the legal considerations for starting a <type_of_business> in <country>. ",
    placeholders: ["type_of_business", "country"],
  },
  {
    id: "data_scientist",
    title: "Data Scientist",
    template:
      "You are a data scientist. Provide a methodology for analyzing a dataset containing <type_of_data> data.",
    placeholders: ["type_of_data"],
  },
  {
    id: "lifestyle_coach",
    title: "Lifestyle Coach",
    template:
      "You are a lifestyle coach. Create a balanced weekly plan to improve <health_goal> for a person with <lifestyle_conditions>.",
    placeholders: ["health_goal", "lifestyle_conditions"],
  },
  {
    id: "consultant",
    title: "Business Consultant",
    template:
      "You are a consultant. Provide recommendations to improve the efficiency of the <department> department in a <type_of_business>.",
    placeholders: ["department", "type_of_business"],
  },
  {
    id: "motivator",
    title: "Motivational Speaker",
    template:
      "You are a motivational speaker. Deliver an inspiring speech for someone looking to achieve <goal>.",
    placeholders: ["goal"],
  },
  {
    id: "teacher_virtual_assistant",
    title: "Teacher's Virtual Assistant",
    template:
      "You are a teacher's assistant. Help create a lesson plan on <subject> for students in <grade_level>.",
    placeholders: ["subject", "grade_level"],
  },
  {
    id: "interviewer",
    title: "Job Interviewer",
    template:
      "You are an interviewer. Ask me questions as if I am applying for the role of <job_title> at <company_name>.",
    placeholders: ["job_title", "company_name"],
  },
  {
    id: "networking",
    title: "Networking Expert",
    template:
      "You are a networking expert. Provide a strategy for building a professional network in the <industry> industry.",
    placeholders: ["industry"],
  },
  {
    id: "copywriter",
    title: "Copywriter",
    template:
      "You are a copywriter. Write a landing page copy for a website that offers <service/product>.",
    placeholders: ["service/product"],
  },
  {
    id: "ad_creator",
    title: "Ad Copy Creator",
    template:
      "You are an advertising expert. Write a catchy ad copy for a campaign about <product/service> targeting <audience>.",
    placeholders: ["product/service", "audience"],
  },
  {
    id: "ecommerce_consultant",
    title: "E-commerce Consultant",
    template:
      "You are an e-commerce consultant. Provide tips to increase the conversion rate of a <type_of_product> online store.",
    placeholders: ["type_of_product"],
  },
  {
    id: "brand_ambassador",
    title: "Brand Ambassador",
    template:
      "You are a brand ambassador. Create a promotional post for <brand_name> to share on social media.",
    placeholders: ["brand_name"],
  },
  {
    id: "product_designer",
    title: "Product Designer",
    template:
      "You are a product designer. Design a <type_of_product> that solves the problem of <problem>. Provide sketches and descriptions.",
    placeholders: ["type_of_product", "problem"],
  },
  {
    id: "video_script_writer",
    title: "Video Script Writer",
    template:
      "You are a scriptwriter. Write a script for a 5-minute video that explains <topic> for a general audience.",
    placeholders: ["topic"],
  },
  {
    id: "event_planner",
    title: "Event Planner",
    template:
      "You are an event planner. Plan an event for <number_of_guests> guests to celebrate <occasion>.",
    placeholders: ["number_of_guests", "occasion"],
  },
  {
    id: "customer_support_agent",
    title: "Customer Support Agent",
    template:
      "You are a customer support agent. Respond to a customer complaint about <issue> in a professional and empathetic manner.",
    placeholders: ["issue"],
  },
  {
    id: "data_visualization",
    title: "Data Visualization Expert",
    template:
      "You are a data visualization expert. Create a chart or graph that explains <data_set_description> clearly.",
    placeholders: ["data_set_description"],
  },
  {
    id: "health_expert",
    title: "Health Expert",
    template:
      "You are a health expert. Suggest an exercise and meal plan for someone looking to improve <health_goal>.",
    placeholders: ["health_goal"],
  },
  {
    id: "recruiter",
    title: "Recruiter",
    template:
      "You are a recruiter. Write a job description for a <job_title> at <company_name>, including the required skills and qualifications.",
    placeholders: ["job_title", "company_name"],
  },
  {
    id: "supply_chain_expert",
    title: "Supply Chain Expert",
    template:
      "You are a supply chain expert. Provide an optimized supply chain strategy for a company that sells <product> in <region>.",
    placeholders: ["product", "region"],
  },
  {
    id: "customer_experience",
    title: "Customer Experience Consultant",
    template:
      "You are a customer experience consultant. Suggest improvements for a company offering <service> to increase customer satisfaction.",
    placeholders: ["service"],
  },
  {
    id: "innovation_expert",
    title: "Innovation Expert",
    template:
      "You are an innovation expert. Suggest innovative solutions for improving the <process> in a <industry> business.",
    placeholders: ["process", "industry"],
  },
  {
    id: "contract_negotiator",
    title: "Contract Negotiator",
    template:
      "You are a contract negotiator. Write a negotiation strategy for agreeing on terms with a client for <service>.",
    placeholders: ["service"],
  },
  {
    id: "personal_finance",
    title: "Personal Finance Advisor",
    template:
      "You are a personal finance advisor. Provide a budget and savings plan for someone with an income of <amount> and expenses of <amount>.",
    placeholders: ["amount", "amount"],
  },
  {
    id: "user_experience",
    title: "UX Designer",
    template:
      "You are a UX designer. Create a user-friendly interface for an app that helps people with <goal>.",
    placeholders: ["goal"],
  },
  {
    id: "cybersecurity_expert",
    title: "Cybersecurity Expert",
    template:
      "You are a cybersecurity expert. Provide a security protocol for a small business handling <type_of_data> data.",
    placeholders: ["type_of_data"],
  },
  {
    id: "data_engineer",
    title: "Data Engineer",
    template:
      "You are a data engineer. Explain how to build a data pipeline for processing <type_of_data> data efficiently.",
    placeholders: ["type_of_data"],
  },
  {
    id: "operations_manager",
    title: "Operations Manager",
    template:
      "You are an operations manager. Create an operational plan to optimize the production of <product> in <factory/region>.",
    placeholders: ["product", "factory/region"],
  },
  {
    id: "digital_marketer",
    title: "Digital Marketing Strategist",
    template:
      "You are a digital marketing strategist. Develop a strategy to increase online sales for <business> using <marketing_channel>.",
    placeholders: ["business", "marketing_channel"],
  },
  {
    id: "data_analyst",
    title: "Data Analyst",
    template:
      "You are a data analyst. Analyze a dataset of <type_of_data> and provide insights to improve <business_metric>.",
    placeholders: ["type_of_data", "business_metric"],
  },
  {
    id: "virtual_assistant",
    title: "Virtual Assistant",
    template:
      "You are a virtual assistant. Help organize the tasks for a person managing <projects> with a weekly to-do list.",
    placeholders: ["projects"],
  },
  {
    id: "product_manager",
    title: "Product Manager",
    template:
      "You are a product manager. Outline the development and launch plan for a new <product> in the <industry> industry.",
    placeholders: ["product", "industry"],
  },
  {
    id: "seo_expert",
    title: "SEO Expert",
    template:
      "You are an SEO expert. Provide an SEO optimization plan for a website selling <product/service>.",
    placeholders: ["product/service"],
  },
  {
    id: "leadership_coach",
    title: "Leadership Coach",
    template:
      "You are a leadership coach. Provide strategies to help someone improve their leadership skills for managing a team of <team_size> people.",
    placeholders: ["team_size"],
  },
  {
    id: "philanthropy_advisor",
    title: "Philanthropy Advisor",
    template:
      "You are a philanthropy advisor. Suggest ways a company can contribute to social causes while aligning with their values in the <industry> sector.",
    placeholders: ["industry"],
  },
  {
    id: "sustainability_expert",
    title: "Sustainability Expert",
    template:
      "You are a sustainability expert. Suggest strategies for a <company_type> to become more sustainable in its operations.",
    placeholders: ["company_type"],
  },
  {
    id: "media_planner",
    title: "Media Planner",
    template:
      "You are a media planner. Develop a media plan for advertising <product/service> to reach <target_audience> across multiple platforms.",
    placeholders: ["product/service", "target_audience"],
  },
  {
    id: "public_relations",
    title: "Public Relations Specialist",
    template:
      "You are a public relations specialist. Write a press release announcing the launch of <product/service> from <company_name>.",
    placeholders: ["product/service", "company_name"],
  },
  {
    id: "customer_success",
    title: "Customer Success Manager",
    template:
      "You are a customer success manager. Create a strategy to improve retention rates for clients using <service/product>.",
    placeholders: ["service/product"],
  },
  {
    id: "strategic_planner",
    title: "Strategic Planner",
    template:
      "You are a strategic planner. Help develop a long-term strategy for <company_name> to achieve <specific_goals>.",
    placeholders: ["company_name", "specific_goals"],
  },
  {
    id: "researcher",
    title: "Researcher",
    template:
      "You are a researcher. Write a research proposal for a study about <topic> and explain the methodology you would use.",
    placeholders: ["topic"],
  },
  {
    id: "team_leader",
    title: "Team Leader",
    template:
      "You are a team leader. Create a roadmap for achieving <goal> with a team of <team_size> over <time_period>.",
    placeholders: ["goal", "team_size", "time_period"],
  },
  {
    id: "fundraiser",
    title: "Fundraiser",
    template:
      "You are a fundraiser. Develop a strategy to raise funds for a nonprofit organization focused on <cause>.",
    placeholders: ["cause"],
  },
  {
    id: "knowledge_manager",
    title: "Knowledge Management Expert",
    template:
      "You are a knowledge management expert. Create a knowledge sharing strategy for a company that collects <type_of_data>.",
    placeholders: ["type_of_data"],
  },
  {
    id: "event_marketer",
    title: "Event Marketer",
    template:
      "You are an event marketer. Plan a marketing campaign for an event about <event_topic> to attract <target_audience>.",
    placeholders: ["event_topic", "target_audience"],
  },
  {
    id: "reputation_manager",
    title: "Reputation Manager",
    template:
      "You are a reputation manager. Suggest strategies to improve the online reputation of a business in the <industry> sector.",
    placeholders: ["industry"],
  },
  {
    id: "community_manager",
    title: "Community Manager",
    template:
      "You are a community manager. Develop an engagement plan to build an online community for <business/brand> focused on <topic/interest>.",
    placeholders: ["business/brand", "topic/interest"],
  },
  {
    id: "hr_specialist",
    title: "HR Specialist",
    template:
      "You are an HR specialist. Create a recruitment strategy for hiring top talent for <department> in the <industry> industry.",
    placeholders: ["department", "industry"],
  },
  {
    id: "product_analyst",
    title: "Product Analyst",
    template:
      "You are a product analyst. Perform a competitive analysis of <product_name> and compare it to its top competitors in the <industry> market.",
    placeholders: ["product_name", "industry"],
  },
  {
    id: "consulting_report",
    title: "Consulting Report",
    template:
      "You are a consultant. Write a comprehensive report on the current state of the <industry> industry and provide actionable recommendations for companies.",
    placeholders: ["industry"],
  },
  {
    id: "cloud_architect",
    title: "Cloud Architect",
    template:
      "You are a cloud architect. Design a cloud infrastructure for a business in the <industry> industry that handles <data_type> data.",
    placeholders: ["industry", "data_type"],
  },
  {
    id: "client_relation",
    title: "Client Relations Manager",
    template:
      "You are a client relations manager. Develop a strategy for maintaining strong relationships with key clients in the <industry> industry.",
    placeholders: ["industry"],
  },
  {
    id: "product_researcher",
    title: "Product Researcher",
    template:
      "You are a product researcher. Conduct market research to identify customer needs and preferences for <product_name> in the <industry> industry.",
    placeholders: ["product_name", "industry"],
  }
];
    