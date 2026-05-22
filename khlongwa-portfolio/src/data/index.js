export const PERSONAL = {
  name: "Kusasalakhe Hlongwa",
  handle: "yourhandle",
  title: "Aspriring Systems Administrator",
  tagline: "Aspiring sysadmin with experience in backend development and a growing interest in Linux, infrastructure, and automation",
  bio: "I live at the intersection of development and infrastructure — where .NET backends talk to Linux servers, where CI/CD pipelines ship code silently at 3am, and where a well-tuned Docker Compose file is a work of art. Recently transitioned into IT with a focus on sysadmin and networking, I care deeply about systems that are observable, reproducible, and resilient.",
  bio2: "Whether it's scripting an AD bulk-user provisioning job in PowerShell, containerising a .NET API, or setting up a GitHub Actions pipeline — I think in systems. The bootcamp pushed me into AI/ML territory, and I found it surprisingly natural: data pipelines, model serving, reproducible environments — it's all infrastructure with different labels.",
  location: "Durban, South Africa",
  email: "ayandahlongwa21@gmail.com",
  github: "khlongwa-dev",
  linkedin: "k-hlongwa",
};

export const SKILLS = [
  { category: "Backend",         items: ["C# / .NET", "ASP.NET Core", "REST APIs", "Entity Framework"] },
  { category: "Infrastructure",  items: ["Docker", "Linux (Ubuntu/Debian)", "Windows Server", "Active Directory"] },
  { category: "DevOps",          items: ["CI/CD Pipelines", "Git / GitHub Actions", "PowerShell", "Bash"] },
  { category: "Cloud & Data",    items: ["Cloud Fundamentals", "SQL / Databases", "Networking", "DNS / DHCP"] },
  { category: "AI/ML",           items: ["Python", "Machine Learning", "Data Pipelines", "Model Deployment"] },
];

export const PROJECTS = [
  {
    id: "01",
    title: "Capable The Bot",
    description: "An AI-powered learning assistant embedded in a Data Science education page. Answers student questions across Machine Learning, NLP, Deep Learning, Computer Vision, LLMs, and AI Ethics — scoped strictly to curriculum content and explained at a beginner-friendly level.",
    tags: ["React", "Vite", "JavaScript", "Gemini"],
    demo: "https://capable-bot.vercel.app/",
    repo: "https://github.com/khlongwa-dev/capable-bot",
  },
  {
    id: "02",
    title: "Lumina",
    description: "A developer productivity tool that generates README files, docstrings, changelogs, and code review reports from raw source code. Powered by Groq and Gemini, it accepts code input and returns structured, professional documentation instantly — cutting the most skipped part of development down to seconds.",
    tags: ["Python", "PostgreSQL", "FastAPI", "React", "Gemini"],
    demo: "https://lumina-documentation-tool.vercel.app/",
    repo: "https://github.com/khlongwa-dev/lumina-documentation-tool",
  },
  {
    id: "03",
    title: "PathFinder",
    description: "A South African school career guidance app that analyses a learner's subject marks, APS score, and personality profile to recommend careers, university courses, and subjects to improve. Uses Gemini for structured analysis and Groq (Llama 3) for a live SA-contextual career chat — referencing real institutions, NQF levels, and local job market demand.",
    tags: ["React", "Vite", "Gemini", "Groq"],
    demo: "https://pathfinder-ai-pied.vercel.app/",
    repo: "https://github.com/khlongwa-dev/pathfinder-ai",
  },
];

export const NAV_LINKS = ["about", "skills", "projects", "contact"];
