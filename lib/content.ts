export const profile = {
  name: "Salah Gnaoui",
  role: "AI Engineering Student",
  location: "Tunis, Tunisia",
  email: "sgnaoui005@gmail.com",
  phone: "+216 97 527 362",
  github: "https://github.com/SalahGnaoui",
  linkedin: "https://www.linkedin.com/in/salah-gnaoui-779391254",
  eyebrow: "AI engineering · ESPRIT",
  headlineLead: "Systems that work",
  headlineEmphasis: "outside the notebook.",
  sub: "Sensors, models, and products for farms, brands, and public institutions. Built in Tunis — currently interning at PASS Consulting Group.",
};

export const stats = [
  { value: "1st", label: "Hack4Justice 2026" },
  { value: "3rd", label: "MutualHack 2025" },
  { value: "16.42", label: "Major de promotion" },
  { value: "3", label: "NVIDIA certificates" },
];

export const about = {
  paragraphs: [
    "I’m an AI engineering student at ESPRIT. The work starts with the people who have to use it: a morning on a farm before BoviTech, a tax form before TASRIH, a brand brief before COLAB.",
    "Before ESPRIT I finished an applied bachelor in IT at ISET Zaghouan — major de promotion, mention Excellent. I led Enactus ISET Zaghouan, then mentored student teams across Tunisia.",
  ],
};

export type Role = {
  id: string;
  title: string;
  org: string;
  date: string;
  bullets: string[];
  logo: string;
};

export const roles: Role[] = [
  {
    id: "pass",
    title: "AI / Software Engineering Intern",
    org: "PASS Consulting, Tunisia Development Center",
    date: "June 2026 — Present",
    logo: "/media/logo-pass.jpg",
    bullets: [
      "Contributing to PASS AI Assistant (PIA), an internal AI-assisted developer tool, including its migration from an Angular interface to Code-OSS / VS Code.",
      "Developing features for TRACE, a full-stack issue tracker (Spring Boot, Angular, MySQL).",
    ],
  },
  {
    id: "access",
    title: "Full-Stack & AI Developer",
    org: "ACCESS Group Tunisia · Final-year internship",
    date: "Feb 2025 — May 2025",
    logo: "/media/logo-access-tight.png",
    bullets: [
      "Built COLAB, a full-stack influencer campaign platform (React.js, Node.js/Express, MongoDB) with an OpenAI-powered brief generator, a creator scoring engine, and a data collection pipeline.",
      "Designed dashboards and automation workflows for campaign management.",
      "Delivered the graduation project across 3 Agile SCRUM sprints.",
    ],
  },
  {
    id: "mentor",
    title: "Regional Mentor",
    org: "Enactus Tunisia",
    date: "Sep 2024 — Present",
    logo: "/media/logo-enactus.jpg",
    bullets: [
      "Mentored student teams developing social and environmental impact projects.",
      "Delivered coaching sessions on teamwork, conflict management, and project structuring.",
      "Contributed to expanding and reactivating the Enactus network.",
    ],
  },
  {
    id: "graines",
    title: "Summer Internship",
    org: "Graines d’Entrepreneurs",
    date: "Jul 2024 — Aug 2024",
    logo: "/media/logo-graines.jpg",
    bullets: [
      "Designed and facilitated entrepreneurship workshops for youth (ages 11–16).",
      "Guided participants through project ideation, budgeting, and digital creation.",
    ],
  },
];

export type Project = {
  id: string;
  name: string;
  year: string;
  summary: string;
  details: string[];
  tags: string[];
  image?: string;
  fit?: "cover" | "contain";
  mark?: string;
  href?: string;
};

export const projects: Project[] = [
  {
    id: "bovitech",
    name: "BoviTech",
    year: "2026",
    summary:
      "A collar, the barn, and the cow’s voice. Six models share one API, and the farmer opens a phone.",
    details: [
      "Behavior · 7 classes · 82.6%",
      "Milk yield · R² 0.95",
      "Stress · ~2 hours ahead · 86.8%",
      "Illness · SHAP · 96.9%",
    ],
    tags: ["React Native", "PyTorch", "XGBoost"],
    image: "/media/bovitech/cover.png",
    fit: "contain",
    mark: "#011208",
    href: "/projects/bovitech",
  },
  {
    id: "tasrih",
    name: "TASRIH",
    year: "2026",
    summary:
      "From the invoices a company already has to a prefilled Tunisian monthly return. 1st at Hack4Justice, 15,000 DT.",
    details: ["1st · Hack4Justice", "15,000 DT", "5 steps to the official form", "CIF · Fatoora · TEJ"],
    tags: ["React", "FastAPI", "OCR"],
    image: "/media/tasrih/cover.png",
    fit: "contain",
    href: "/projects/tasrih",
  },
  {
    id: "colab",
    name: "COLAB",
    year: "2025",
    summary:
      "End-of-studies platform for ACCESS, built with Bechir Guerriche. A brand posts a brief, a creator applies, and every profile carries a score out of 100.",
    details: ["Score out of 100", "3 sprints", "Jan — May 2025", "With Bechir Guerriche"],
    tags: ["React", "Node.js", "MongoDB", "OpenAI"],
    image: "/media/colab/cover.jpg",
    fit: "contain",
    href: "/projects/colab",
  },
  {
    id: "guidini",
    name: "Guidini",
    year: "2025",
    summary:
      "Health claims, simplified. An insurer picks the modules, sets the branding, and launches in weeks. 3rd at MutualHack, 5,000 DT.",
    details: ["3rd · MutualHack", "5,000 DT", "4 steps to launch", "Team Git Commit"],
    tags: ["Insurance", "API", "MAE"],
    image: "/media/guidini/cover.png",
    fit: "contain",
    mark: "#ffffff",
    href: "/projects/guidini",
  },
  {
    id: "stageni",
    name: "StageNi",
    year: "2024",
    summary:
      "Internship applications, candidate tracking, and onboarding for La Poste Tunisienne.",
    details: ["Requirements and UML", "Full deployment"],
    tags: ["Angular", "Node.js", "MySQL"],
  },
  {
    id: "fashion",
    name: "Fashion Analytics",
    year: "2024",
    summary:
      "A warehouse for fashion sales and seasons, predictive models, and Power BI dashboards for people who don't want another raw export.",
    details: ["Warehouse design", "Predictive models", "Power BI"],
    tags: ["Python", "SQL", "Power BI"],
  },
];

export type SkillGroup = {
  id: string;
  label: string;
  items: { id: string; name: string }[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "ai",
    label: "AI & machine learning",
    items: [
      { id: "pytorch", name: "PyTorch" },
      { id: "xgboost", name: "XGBoost" },
      { id: "dl", name: "Deep Learning" },
      { id: "cv", name: "Computer Vision" },
      { id: "genai", name: "Generative AI" },
      { id: "nlp", name: "NLP" },
      { id: "openai", name: "OpenAI API" },
    ],
  },
  {
    id: "web",
    label: "Web & mobile",
    items: [
      { id: "react", name: "React" },
      { id: "node", name: "Node.js" },
      { id: "native", name: "React Native" },
      { id: "fastapi", name: "FastAPI" },
      { id: "angular", name: "Angular" },
      { id: "django", name: "Django" },
    ],
  },
  {
    id: "data",
    label: "Data",
    items: [
      { id: "python", name: "Python" },
      { id: "sql", name: "SQL" },
      { id: "mongo", name: "MongoDB" },
      { id: "powerbi", name: "Power BI" },
      { id: "pandas", name: "Pandas" },
    ],
  },
  {
    id: "lang",
    label: "Languages",
    items: [
      { id: "js", name: "JavaScript" },
      { id: "ts", name: "TypeScript" },
      { id: "java", name: "Java" },
      { id: "dart", name: "Dart" },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    items: [
      { id: "git", name: "Git" },
      { id: "rest", name: "REST APIs" },
      { id: "agile", name: "Agile" },
      { id: "streamlit", name: "Streamlit" },
      { id: "arduino", name: "Arduino" },
    ],
  },
];

export const education = [
  {
    id: "esprit",
    school: "École Supérieure Privée d’Ingénierie et de Technologies — ESPRIT",
    program: "Engineering Degree in Artificial Intelligence",
    date: "2025 — 2028",
    bullets: [] as string[],
    logo: "/media/logo-esprit.png",
    wide: true,
  },
  {
    id: "iset",
    school: "Higher Institute of Technological Studies of Zaghouan",
    program: "Bachelor’s Degree in Information Systems Development",
    date: "2022 — 2025",
    bullets: ["Graduated with Excellent distinction", "Top of the class"],
    logo: "/media/logo-iset.png",
    wide: false,
  },
];

export const awards = [
  {
    title: "Mission 3.0 · Chahrity",
    detail: "1,000 DT · Enactus TBS · HiiL",
    body: "After seeing the impact of Mission 2.0, I was eager to participate in Mission 3.0, and it did not disappoint. Thanks to Enactus TBS.\n\nOur first race, powered by HiiL, addressed employment injustice. We developed Chahrity, a way for employees to avoid underpayment: salaries calculated from their inputs and the fixed rates, a check between the paycheck they received and the salary that was calculated, and a place to keep several paychecks together.",
    image: "/media/mission-3.jpg?v=3",
  },
  {
    title: "NOPALEER · Advanced Stage",
    detail: "Race4Green finalist · Enactus",
    body: "With NOPALEER, we’re not just creating an alternative to traditional leather. We’re leading Tunisia toward a sustainable future.\n\nAs CEO, I worked with the team on a certified vegan leather: 90% less water than the industry’s 400 billion liters a year, 86% less carbon from leather production, and a toxicity-free product. We pitched it to artisans, fashion brands, and automotive companies.\n\nFinalists at Race4Green, supported by CJD Tunisie and Greenov'i, and financed by the European Union through the green entrepreneurship component of Tunisie Verte & Durable. The program is implemented by Expertise France, with CITET, the Ministry of Environment, and the Ministry of Economy and Planning.",
    image: "/media/nopaleer.jpg",
    href: "https://www.linkedin.com/company/nopaleerveganleather/",
  },
  {
    title: "Bal des Projets – 13th Edition",
    detail: "ESPRIT · 2026",
    body: "Proud to have presented BoviTech at “Bal des Projets 2026” among inspiring ideas and talented innovators.\n\nBoviTech started as a university project, born between classroom walls, but it soon grew into something more — a vision shaped by curiosity, teamwork and the hope of bringing technology closer to the field.\n\nGrateful to everyone who contributed to this journey: my teammates and supervisors.",
    image: "/media/bal-des-projets.jpg?v=2",
  },
  {
    title: "1st · Hack4Justice",
    detail: "TASRIH · Challenge A · 15,000 DT",
    image: "/media/hack4justice.jpg",
  },
  {
    title: "3rd · MutualHack",
    detail: "Guidini · 1,600+ applicants · 5,000 DT",
    image: "/media/mutualhack.jpg",
  },
  {
    title: "Mention Excellent",
    detail: "ISET Zaghouan · 20 June 2025",
    image: "/media/graduation.jpg",
  },
];

export type Certificate = {
  title: string;
  issuer: string;
  date: string;
  id: string;
  href: string;
  image: string;
  external?: string;
};

export const certificates: Certificate[] = [
  {
    title: "Building AI Agents with Multimodal Models",
    issuer: "NVIDIA",
    date: "21 Nov 2026",
    id: "vosOJR9cRc6rxS-rGReFLg",
    image: "/media/certs/nvidia-agents.jpg?v=2",
    href: "/certs/nvidia-agents.pdf",
    external: "https://learn.nvidia.com/certificates?id=vosOJR9cRc6rxS-rGReFLg",
  },
  {
    title: "Generative AI with Diffusion Models",
    issuer: "NVIDIA",
    date: "2 Apr 2026",
    id: "I9ruUrobRi6_sFKabsx9mA",
    image: "/media/certs/nvidia-diffusion.jpg?v=2",
    href: "/certs/nvidia-diffusion.pdf",
    external: "https://learn.nvidia.com/certificates?id=I9ruUrobRi6_sFKabsx9mA",
  },
  {
    title: "Fundamentals of Deep Learning",
    issuer: "NVIDIA",
    date: "20 Dec 2025",
    id: "0UgYJCd_TDeTo1AZceJduw",
    image: "/media/certs/nvidia-deep-learning.jpg?v=2",
    href: "/certs/nvidia-deep-learning.pdf",
    external: "https://learn.nvidia.com/certificates?id=0UgYJCd_TDeTo1AZceJduw",
  },
  {
    title: "Introduction to Python",
    issuer: "365 Data Science",
    date: "15 Nov 2024",
    id: "CC-1C0F211540",
    image: "/media/certs/python.jpg",
    href: "/certs/python.pdf",
  },
  {
    title: "Intro to ChatGPT and Generative AI",
    issuer: "365 Data Science",
    date: "13 Nov 2024",
    id: "CC-578B384A71",
    image: "/media/certs/chatgpt.jpg",
    href: "/certs/chatgpt.pdf",
  },
  {
    title: "Introduction to Jupyter",
    issuer: "365 Data Science",
    date: "13 Nov 2024",
    id: "CC-1CAB3E7915",
    image: "/media/certs/jupyter.jpg",
    href: "/certs/jupyter.pdf",
  },
  {
    title: "Git and GitHub",
    issuer: "365 Data Science",
    date: "11 Nov 2024",
    id: "CC-EFA563B0A6",
    image: "/media/certs/git-github.jpg",
    href: "/certs/git-github.pdf",
  },
];
