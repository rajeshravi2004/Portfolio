export const siteConfig = {
  availability: "Available for new opportunities",
  experience: "1+ year building real products",
  email: "ravirajesh988@gmail.com",
  phone: "+91 88837 61709",
  phoneHref: "tel:+918883761709",
  github: "https://github.com/rajeshravi2004",
  linkedin: "https://www.linkedin.com/in/rajesh-ravi-22684130b/",
  carescribe: "https://carescribe.health",
} as const;

export const education = [
  { title: "BE in Information Technology", institution: "Annamalai University", period: "2021–2025", score: "OGPA: 8.73" },
  { title: "Higher Secondary Education", institution: "DVC Hr Sec School", period: "2020–2021", score: "89.9%" },
  { title: "Matriculation", institution: "DVC Hr Sec School", period: "2018–2019", score: "92.0%" },
] as const;

export const certifications = [
  { title: "DCA (Diploma in Computer Application)", year: "2021", detail: "MS Word, Excel, Tally ERP9, and PowerPoint", tools: ["MS Word", "Excel", "Tally ERP9", "PowerPoint"] },
  { title: "Typewriting English Junior", year: "2019", detail: "First class certification", tools: [] },
] as const;

export const roles = [
  {
    title: "Junior Full Stack Developer",
    company: "Mittai Healthcare Private Limited",
    logo: "/company-logos/mittai.png",
    website: "https://carescribe.health",
    period: "Jul 2025–Present",
    location: "Chennai, India",
    description: "Built CareScribe, a full-stack medical transcription platform that converts doctor-patient conversations into OPD sheets. Implemented PostgreSQL, Express, Node.js, React, WebSockets, Cloud Storage, and Pub/Sub architecture.",
    stack: ["PostgreSQL", "Express.js", "Node.js", "React", "WebSockets", "Cloud Storage", "Pub/Sub"],
  },
  {
    title: "Fullstack Intern Developer",
    company: "Mittai Healthcare Private Limited",
    logo: "/company-logos/mittai.png",
    website: "https://carescribe.health",
    period: "Mar 2025–Jun 2025",
    location: "Chennai, India",
    description: "Developed healthcare workflows for doctors, including OPD, IPD, and discharge summary generation. Integrated LLM-driven responses and worked across React, Node.js, Python, PostgreSQL, Google Cloud, Docker, Kubernetes, Pub/Sub, and WebSockets.",
    stack: ["React", "Node.js", "Python", "PostgreSQL", "Google Cloud Platform", "Docker", "Kubernetes", "Pub/Sub", "WebSockets"],
  },
  {
    title: "AI/ML Internship Scholar",
    company: "AIIRF-EDII",
    logo: "/company-logos/aiirf.png",
    website: "https://aiirf.com",
    period: "Jun 2024–Jul 2024",
    location: "Chidambaram",
    description: "Learned clustering, regression, deep learning techniques, and practical AI/ML tooling through hands-on model and data processing work.",
    stack: ["AI / ML", "Deep Learning", "Data Processing"],
  },
  {
    title: "UI/UX Internship Scholar",
    company: "AIIRF-EDII",
    logo: "/company-logos/aiirf.png",
    website: "https://aiirf.com",
    period: "Jun 2023–Jul 2023",
    location: "Chidambaram",
    description: "Worked with app landing templates, project structure, and UI/UX fundamentals for clearer interface design and user flows.",
    stack: ["UI / UX", "Responsive Design"],
  },
] as const;

export const techGroups = [
  { name: "Frontend & State", items: ["React", "Next.js", "Vanilla JavaScript", "JavaScript", "TypeScript", "HTML5", "CSS3", "SCSS", "Stylesheets", "Bootstrap", "Tailwind CSS", "Redux", "Responsive Design", "Electron", "XML"] },
  { name: "Backend & Real-time", items: ["Node.js", "NestJS", "Express.js", "Python", "FastAPI", "Flask", "Django", "REST APIs", "HTTP / HTTPS", "AIOHTTP", "WebSockets"] },
  { name: "Data & Caching", items: ["PostgreSQL", "MySQL", "Qdrant", "MongoDB", "MariaDB", "Redis", "FAISS"] },
  { name: "Automation & Scraping", items: ["Playwright", "Selenium", "Puppeteer", "Beautiful Soup", "Web Scraping", "Automation Testing", "PDF Generation"] },
  { name: "Cloud & Infrastructure", items: ["Google Cloud Platform", "Google Cloud Storage", "Google Cloud API Gateway", "Pub/Sub", "AWS", "Amazon S3", "Docker", "Kubernetes", "API Security"] },
  { name: "AI & Retrieval", items: ["Vertex AI", "LLM Integration", "Prompt Engineering", "RAG", "LangChain", "Google Gemini AI", "Chat APIs"] },
  { name: "Browser Platform", items: ["IndexedDB", "Cookies", "Local Storage", "Session Storage", "Private State Tokens", "Back/Forward Cache", "Background Fetch", "Notifications API", "Payment Handler"] },
  { name: "Languages, Payments & Web3", items: ["C", "Python", "C++", "Java", "C#", "R", "Stripe", "Razorpay", "Invoice Ninja", "Blockchain Tools", "Web3"] },
  { name: "Documentation & Tools", items: ["Swagger Documentation", "OpenAPI", "Postman", "Git", "GitHub", "VS Code", "JSON"] },
] as const;

export const skills = [
  { name: "Frontend Development", items: [["React", 90], ["JavaScript", 85], ["HTML5", 95], ["CSS3", 90], ["Tailwind CSS", 85]] },
  { name: "Backend Development", items: [["Node.js", 85], ["Express.js", 80], ["Python", 90], ["Django", 75], ["Flask", 80]] },
  // Source content is PostgreSQL-heavy, but this supplied group lists MySQL/MongoDB/Oracle. Confirm before changing it.
  { name: "Database & Cloud", items: [["MySQL", 85], ["MongoDB", 80], ["Oracle", 75], ["REST APIs", 85]] },
  { name: "Automation & Tools", items: [["Selenium", 80], ["Playwright", 85], ["Web Scraping", 90], ["Puppeteer", 75], ["Git", 85]] },
] satisfies ReadonlyArray<{ name: string; items: ReadonlyArray<readonly [string, number]> }>;

export type Project = {
  number: string;
  title: string;
  type: string;
  description: string;
  features: readonly string[];
  stack: readonly string[];
  github?: string;
  demo?: string;
  links?: readonly { label: string; href: string }[];
  downloads?: readonly { label: string; href: string }[];
  // The card shows public/projects/<visual>.webp.
  visual: "vectormind" | "resume" | "music" | "kavach" | "aasaan" | "pesu" | "megamcast" | "web-studio" | "applypilot" | "sahayak" | "hims";
};

export const projects: readonly Project[] = [
  {
    number: "01",
    title: "VectorMind",
    type: "AI agent platform",
    description: "A multi-tenant platform that turns private documents into evidence-grounded AI agents, tests them against evaluation sets, and publishes them as hosted REST APIs and MCP servers.",
    features: ["Hybrid semantic and full-text retrieval with citations", "Evaluation sets that gate publishing, plus per-user quotas", "Resumable document indexing and 20 industry instruction packs"],
    stack: ["Python", "FastAPI", "React", "TypeScript", "Gemini", "Supabase", "pgvector", "MCP"],
    demo: "https://rajesh-chatbot-2zcd.vercel.app",
    visual: "vectormind",
  },
  {
    number: "02",
    title: "Rajify",
    type: "Music discovery platform",
    description: "A music discovery experience across web, Windows, and native Flutter Android apps, with YouTube-powered playback, personal libraries, and synced listening preferences.",
    features: ["Playlists, favorites, history, and queue controls", "Google sign-in and cross-device preference sync", "Windows installer and Android APK downloads"],
    stack: ["React 19", "Electron", "Flutter", "Dart", "YouTube API", "Supabase"],
    github: "https://github.com/rajeshravi2004/RajAudios",
    demo: "https://rajaudios.vercel.app",
    downloads: [
      { label: "Windows EXE", href: "https://github.com/rajeshravi2004/RajAudios/releases/download/v1.1.0-downloads-preview/rajify-windows-setup.exe" },
      { label: "Android APK", href: "https://github.com/rajeshravi2004/RajAudios/releases/download/v1.1.0-downloads-preview/rajify-android.apk" },
    ],
    visual: "music",
  },
  {
    number: "03",
    title: "Resume Studio",
    type: "Career productivity suite",
    description: "An AI-assisted resume workspace with reusable profiles, tailored resume versions, live previews, and flexible templates for individuals, career coaches, and teams.",
    features: ["ATS analysis and job-description matching", "AI writing and LinkedIn profile import", "PDF, DOCX, HTML, and JSON exports"],
    stack: ["React", "Node.js", "Express.js", "Supabase", "OpenAI", "Puppeteer"],
    github: "https://github.com/rajeshravi2004/Resume-Builder",
    demo: "https://resume-builder-seven-sandy.vercel.app",
    visual: "resume",
  },
  {
    number: "04",
    title: "Kavach",
    type: "Scam message checker",
    description: "Paste an SMS or WhatsApp message and find out whether it looks like a scam, and why. Kavach is a 2-billion-parameter model fine-tuned on messages received in India; the website uses a much smaller checker that runs inside the browser.",
    features: ["Matched a 31B model on 1,000 real test messages", "English, Hindi, Tamil, Hinglish, and Tanglish", "The web checker sends messages nowhere"],
    stack: ["Python", "Qwen3.5-2B", "LoRA fine-tuning", "scikit-learn", "JavaScript"],
    github: "https://github.com/rajeshravi2004/kavach",
    demo: "https://kavach-seven-lemon.vercel.app",
    links: [
      { label: "Hugging Face", href: "https://huggingface.co/rajehsravi332/kavach-qwen3.5-2b-lora" },
      { label: "Kaggle", href: "https://www.kaggle.com/datasets/uiux18/kavach-india-scam-sms" },
    ],
    visual: "kavach",
  },
  {
    number: "05",
    title: "Aasaan",
    type: "Board-exam tutor",
    description: "A tutor for Class 10 to 12 students that explains answers step by step in Tamil, Hindi, and English. It runs offline on a laptop with a small open model, and the web demo runs an even smaller one inside the browser. A fine-tuned model is in development.",
    features: ["Maths and science for Tamil Nadu and NCERT syllabuses", "Calculations are checked by code", "Answers from the student's own textbook PDFs"],
    stack: ["Python", "Qwen3.5", "llama.cpp", "RAG", "JavaScript"],
    github: "https://github.com/rajeshravi2004/aasaan",
    demo: "https://aasaan-five.vercel.app",
    links: [{ label: "Hugging Face", href: "https://huggingface.co/spaces/rajehsravi332/aasaan" }],
    visual: "aasaan",
  },
  {
    number: "06",
    title: "Pesu",
    type: "Spoken-language tutor",
    description: "Say everyday phrases in ten languages, with the meaning in your own language. A small speech model listens inside the browser and shows which words it understood. A voice tutor that you can talk to is in development.",
    features: ["Six Indian languages including English, plus German, Japanese, Arabic, and French", "A recorded voice for every phrase", "Speech is checked on the device"],
    stack: ["JavaScript", "Whisper", "Transformers.js", "Piper TTS", "Python"],
    demo: "https://pesu-ten.vercel.app",
    links: [{ label: "Hugging Face", href: "https://huggingface.co/spaces/rajehsravi332/pesu" }],
    visual: "pesu",
  },
  {
    number: "07",
    title: "MegamCast",
    type: "Satellite rain forecast",
    description: "Rain for the next 1 to 10 hours over India and Sri Lanka, hour by hour, predicted from the live satellite picture by a small neural network trained on a laptop GPU.",
    features: ["Chance of rain and heavy rain for every 11 km", "Cloud movement simulated hour by hour", "Replay of past hours beside the rain that fell"],
    stack: ["Python", "PyTorch", "U-Net", "LightGBM", "FastAPI", "JavaScript"],
    demo: "https://megamcast.vercel.app",
    links: [{ label: "Hugging Face", href: "https://huggingface.co/rajehsravi332/megamcast-rain-unet" }],
    visual: "megamcast",
  },
  {
    number: "08",
    title: "Web Studio",
    type: "Component and style library",
    description: "A studio for browsing, recolouring, and copying interface components. It has 74 categories and 11,599 styles, and every variant follows your own colours.",
    features: ["Exports HTML, CSS, SCSS, Tailwind, Bootstrap, React, and Vue", "Layouts, forms, charts, animations, and original SVG icons", "MCP server for AI coding agents"],
    stack: ["Vanilla JavaScript", "HTML5", "CSS3", "Node.js", "MCP"],
    demo: "https://web-studio-ashy-delta.vercel.app",
    visual: "web-studio",
  },
  {
    number: "09",
    title: "Apply Pilot",
    type: "Job application assistant",
    description: "A saved-answers vault and a browser extension that fills job application forms on company career sites. You review every field and press Submit yourself; nothing is sent automatically.",
    features: ["Autofill or suggest mode, with close matches highlighted for a second look", "Rule-based filling first; Gemini only for questions your saved answers cannot cover", "Never asks the model about salary, visa status, date of birth, or diversity questions"],
    stack: ["React", "TypeScript", "Vite", "Supabase", "Chrome extension", "Gemini"],
    demo: "https://job-apply-copilot-dun.vercel.app",
    visual: "applypilot",
  },
  {
    number: "10",
    title: "Sahayak HR",
    type: "HRMS with explainable AI",
    description: "An open-source HRMS (Horilla, LGPL-2.1) extended with a policy assistant that cites handbook sections, resume screening with evidence and a bias guard, guarded natural-language HR queries, and five new modules for learning, India payroll compliance, engagement, self-service and talent planning.",
    features: ["Self-written evals against baselines: held-out resume ranking correlation 0.93 vs 0.08 for Horilla's built-in matcher; policy answers cite handbook sections", "Read-only SQL guard blocked 25 of 25 hand-written attacks and 15 of 15 prompt injections", "Employee copilot that can only read the signed-in person's own records"],
    stack: ["Python", "Django", "Horilla", "SQLite", "PostgreSQL", "Gemini", "sqlglot", "fastembed"],
    visual: "sahayak",
  },
  {
    number: "11",
    title: "Hospital system on CARE",
    type: "Healthcare information system",
    description: "Work in progress on top of CARE, the open-source hospital information system from the Open Healthcare Network (MIT licence): extension plugins for teleconsultation, medication safety, drug registers, AI-assisted notes with governance, and DPDP privacy controls, with an India compliance gap analysis (ABDM, NABH).",
    features: ["Gap analysis of CARE against an India-ready hospital system", "Plugins built and tested in isolated stacks, separate from the CARE core", "Synthetic patient data only"],
    stack: ["Django", "React", "TypeScript", "PostgreSQL", "FHIR", "LiveKit", "Docker"],
    visual: "hims",
  },
] as const;
