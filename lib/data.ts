export const profile = {
  name: "Jagadeesh D",
  firstName: "Jagadeesh",
  role: "Software Engineer",
  disciplines: ["Python", "Applied ML", "LLM Systems"],
  location: "Chennai, India",
  phone: "+91-8124728484",
  email: "iamjagadeesh.d@gmail.com",
  linkedin: "https://www.linkedin.com/in/jagadeesh-dj",
  github: "https://github.com/jagadeesh-dj",
  resume: "/JAGADEESHD_RESUME.pdf",
  headline: [
    { before: "I build ", accent: "AI-powered" },
    { before: "backend systems that ship" },
    { before: "to production." },
  ],
  subhead:
    "2 years building Python backend services, REST APIs and LLM-powered features — document-processing pipelines, OCR, retrieval systems and Azure deployments.",
  summary:
    "Software Engineer with 2 years of experience building Python backend services, REST APIs and LLM-powered features for production. Experienced in document-processing pipelines, OCR, retrieval systems and Azure deployments. Seeking to apply this foundation to applied machine learning, building and evaluating models that deliver measurable business impact.",
}

export const stats = [
  { value: "2+", label: "Years in production engineering" },
  { value: "80%", label: "Manual effort removed by automation" },
  { value: "50%", label: "Faster API response times" },
  { value: "70%", label: "Less time spent on document lookup" },
]

export const skillGroups = [
  {
    title: "Languages / Data",
    skills: ["Python", "SQL (MySQL, MS SQL Server)", "MongoDB", "Pandas", "NumPy"],
  },
  {
    title: "ML / AI",
    skills: [
      "PyTorch",
      "TensorFlow",
      "OpenCV",
      "Hugging Face",
      "LLM API integration",
      "Prompt engineering",
      "RAG pipelines",
      "LangChain",
    ],
  },
  {
    title: "Backend",
    skills: ["FastAPI", "Flask", "Django", "REST API design", "Microservices"],
  },
  {
    title: "Automation / Tools",
    skills: ["n8n", "Make", "Selenium", "Git", "GitHub", "GitLab"],
  },
  {
    title: "Cloud / DevOps",
    skills: ["Microsoft Azure", "Docker", "CI/CD", "Linux"],
  },
  {
    title: "Core",
    skills: ["Data structures and algorithms", "OOP", "System design fundamentals"],
  },
]

export const marqueeSkills = [
  "Python",
  "FastAPI",
  "Django",
  "Flask",
  "PyTorch",
  "LangChain",
  "RAG Pipelines",
  "LLM Integration",
  "OpenCV",
  "Hugging Face",
  "Docker",
  "Azure",
  "Selenium",
  "n8n",
  "MongoDB",
  "MySQL",
  "Celery",
  "Redis",
  "REST APIs",
  "CI/CD",
]

export const experiences = [
  {
    id: "vknowlabs",
    role: "Software Engineer",
    company: "Vknowlabs",
    location: "Chennai",
    period: "Feb 2026 — Present",
    type: "Full-time",
    current: true,
    description: [
      "Manage application deployment and production monitoring across Linux environments, keeping services available and resolving incidents quickly.",
      "Design and implement Selenium-based automation tools, reducing manual effort on repetitive workflows by 80%.",
      "Develop and maintain Flask and MongoDB services supporting internal applications and document-processing workflows.",
      "Lead code reviews and coordinate release management through GitLab.",
    ],
    technologies: ["Python", "Flask", "MongoDB", "Selenium", "Linux", "GitLab"],
  },
  {
    id: "adhiran",
    role: "Software Engineer",
    company: "Adhiran Infotech",
    location: "Chennai",
    period: "Nov 2024 — Feb 2026",
    type: "Full-time",
    current: false,
    description: [
      "Integrated LLM-based summarization into a document-parsing pipeline, using n8n to connect outputs with live dashboard reporting.",
      "Improved API response times by 50% through SQL query optimization, bottleneck profiling and caching.",
      "Developed and maintained backend services using Flask, Django and FastAPI, delivering new features and resolving production defects.",
      "Deployed and maintained containerized services on Microsoft Azure using Docker, and set up CI/CD pipelines for reliable delivery.",
    ],
    technologies: ["FastAPI", "Django", "Flask", "n8n", "Docker", "Azure", "CI/CD"],
  },
]

export const projects = [
  {
    id: "rag",
    index: "01",
    title: "Multi-Modal RAG System",
    category: "Retrieval / LLMs",
    description:
      "Designed and built a multi-modal Retrieval-Augmented Generation pipeline for semantic and contextual search across mixed content types.",
    highlights: [
      "Implemented retrieval for text, tables and images, improving indexing accuracy on complex documents.",
      "Combined vector search with keyword search in a hybrid approach, reducing manual information lookup time by 70%.",
    ],
    technologies: ["Python", "LangChain", "Vector databases", "LLMs", "Embeddings"],
    image: null as string | null,
    link: "https://github.com/jagadeesh-dj",
  },
  {
    id: "ocr",
    index: "02",
    title: "OCR System",
    category: "Computer Vision",
    description:
      "Built an OCR pipeline using CRAFT for text detection and CRNN with BLSTM and CTC decoding for text recognition from scanned documents.",
    highlights: [
      "Applied image preprocessing and data augmentation to improve extraction quality and recognition accuracy.",
      "Fed OCR output into structured document-processing workflows, enabling downstream automation.",
    ],
    technologies: ["Python", "OpenCV", "CRAFT", "CRNN", "BLSTM", "PyTorch"],
    image: "/document-scanning-ai-interface-clean-design.jpg",
    link: "https://github.com/jagadeesh-dj",
  },
  {
    id: "hrms",
    index: "03",
    title: "HRMS System",
    category: "Backend / AI",
    description:
      "Developed payroll, attendance, leave management and reporting modules using Flask, MySQL and REST APIs.",
    highlights: [
      "Implemented asynchronous processing with Celery and Redis for payroll runs, reports and notifications.",
      "Integrated an LLM-based assistant for document generation and employee query handling.",
    ],
    technologies: ["Python", "Flask", "Celery", "Redis", "MySQL", "REST APIs"],
    image: "/modern-hr-dashboard-interface-dark-theme.jpg",
    link: "https://github.com/jagadeesh-dj",
  },
]

export const education = [
  {
    degree: "Master of Science, Data Science and Business Analytics",
    school: "Vels Institute of Science, Technology & Advanced Studies, Chennai",
    short: "VISTAS, Chennai",
    period: "Jun 2022 — May 2024",
  },
  {
    degree: "Bachelor of Computer Applications",
    school: "S.I.V.E.T College, Chennai",
    short: "S.I.V.E.T, Chennai",
    period: "Jun 2019 — May 2022",
  },
]

export const socialLinks = [
  {
    name: "Email",
    href: `mailto:${profile.email}`,
    label: profile.email,
    external: false,
  },
  {
    name: "LinkedIn",
    href: profile.linkedin,
    label: "linkedin.com/in/jagadeesh-dj",
    external: true,
  },
  { name: "GitHub", href: profile.github, label: "github.com/jagadeesh-dj", external: true },
]
