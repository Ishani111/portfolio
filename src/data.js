// All portfolio content lives here. Edit this file to update the site.
export const profile = {
  name: "Ishani",
  role: "Computer Science Student · Python, FastAPI & React",
  intro:
    "I connect Python and FastAPI backends to LLMs and machine learning models, and I'm drawn to problems where software makes a practical difference.",
  status: "Open to software development internships",
  location: "Prayagraj, India",
  email: "ishani7bbsc@gmail.com",
  github: "https://github.com/Ishani111",
  linkedin: "https://www.linkedin.com/in/ishani-dev",
  resume: "/Ishani-Resume.pdf",
};

export const about = [
  "I'm a B.Tech Computer Science and Engineering student (2024–2028) at United College of Engineering and Research, Prayagraj. I'm comfortable with PostgreSQL, React and Docker.",
  "I want to learn from an engineering team by owning features, taking feedback seriously and shipping work that people use.",
];

export const highlights = [
  { value: "8.3", label: "CGPA" },
  { value: "2028", label: "Graduating" },
  { value: "25/25", label: "NPTEL online assignments" },
];

export const skills = [
  { group: "LLMs & Agents", items: ["LLM APIs (Google Gemini)", "Tool calling", "Prompt engineering", "Generative AI", "Agentic AI fundamentals"] },
  { group: "Backend & Data", items: ["Python", "FastAPI", "PostgreSQL", "pgvector"] },
  { group: "ML & Analytics", items: ["scikit-learn (Random Forest)", "Pandas", "NumPy", "EDA", "Regression", "Matplotlib", "Seaborn", "Power BI"] },
  { group: "Frontend", items: ["React", "JavaScript", "HTML", "CSS", "Streamlit"] },
  { group: "Deployment", items: ["Docker", "Vercel", "GitHub"] },
];

export const projects = [
  {
    title: "Trace Tutor: AI Coding Mentor",
    summary: "A prototype AI tutor that teaches binary search and recursion through hints and practice.",
    points: [
      "Runs Python submissions with Judge0 and uses an LLM to classify mistakes from failed attempts.",
      "Tracks mastery, schedules reviews and adapts explanations and exercise level to each student.",
      "Gets schema-constrained JSON from a local model and gives three levels of hints.",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "Ollama", "Judge0", "React", "Docker"],
    github: "https://github.com/Ishani111/trace-tutor",
  },
  {
    title: "Academic Predictor",
    summary: "A web app that turns a CSV of student data into predicted grades and dropout risk.",
    points: [
      "Trained Random Forest models for grade regression and risk classification, saved with joblib.",
      "Integrated the Gemini API to turn each student's predictions into a personalised advice report.",
    ],
    stack: ["Python", "Streamlit", "Pandas", "NumPy", "scikit-learn", "Gemini API"],
    github: "https://github.com/Ishani111/academic-predictor",
  },
  {
    title: "Portfolio Website",
    summary: "This responsive site, built and deployed to showcase my projects.",
    points: ["Single-page layout with switchable colour themes and a playground of React practice apps."],
    stack: ["React", "CSS", "Vercel"],
    github: "https://github.com/Ishani111/portfolio",
  },
];

export const experience = [
  {
    role: "Generative AI Virtual Intern",
    org: "IBM Career Education Program with IBM Developer Skills Network",
    period: "24 June – 27 August 2026",
    points: [
      "Studied Generative AI fundamentals and how large language models power applications.",
      "Applied these concepts in hands-on projects based on real-world use cases.",
    ],
    link: { label: "View certificate", href: "https://lnkd.in/g63XDsdr" },
  },
  {
    role: "Global Innovation Internship Program",
    org: "Asian Institute of Technology, Bangkok",
    period: "28 June – 12 July 2026",
    points: [
      "Completed a two-week international program covering AI, Agentic AI, prompt engineering, GIS, EDA, Power BI and design thinking.",
      "Learned and collaborated with students from diverse backgrounds.",
    ],
  },
];

export const education = [
  { title: "B.Tech in Computer Science and Engineering", school: "United College of Engineering and Research, Prayagraj", period: "2024 – 2028", detail: "CGPA 8.3" },
  { title: "Intermediate", school: "Bethany Convent School", period: "2023 – 2024", detail: "76%" },
];

export const achievements = [
  { title: "NPTEL Elite: Data Analytics with Python", detail: "IIT Roorkee, January – April 2026. Scored 25/25 in online assignments." },
  { title: "Smart India Hackathon: Participant", detail: "Worked on an automatic irrigation system designed to minimise water loss." },
];
