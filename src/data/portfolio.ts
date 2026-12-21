export const portfolio = {
  name: 'Likhitaa N. J',
  role: 'AI Engineer · Computer Science Student',
  email: 'likhitaa.n.j@gmail.com',
  phone: '9629340967',
  location: 'Coimbatore, India',
  linkedin: 'https://www.linkedin.com/in/likhitaa-n-j-182b7a2b9',
  github: 'https://github.com/likhitaa1447',
  hackerrank: 'https://www.hackerrank.com/profile/likhitaa_n_j',
  summary:
    'Computer Science and Engineering student passionate about Artificial Intelligence, Machine Learning, and building AI-powered applications that solve real-world problems.',
  about: [
    'I’m a Computer Science and Engineering student with a strong interest in Artificial Intelligence, Machine Learning, and software development.',
    'I enjoy building AI-powered applications with Python, retrieval-augmented generation, and LLM APIs. Through personal projects and hackathons, I explore how modern AI can make complex services more accessible and useful.',
  ],
  education: [
    {
      credential: 'B.E. Computer Science and Engineering',
      institution: 'Kathir College of Engineering',
      location: 'Coimbatore',
      period: '2024 — 2028',
      result: 'CGPA 8.5 · through semester 4',
    },
    {
      credential: 'Higher Secondary School Certificate',
      institution: 'Sri Jayendra Saraswaty Vidyalaya',
      location: 'Coimbatore',
      period: '2023 — 2024',
      result: '70.2%',
    },
  ],
  skills: [
    {
      label: 'Programming languages',
      items: ['Python', 'JavaScript', 'HTML', 'CSS'],
    },
    {
      label: 'AI & intelligent systems',
      items: ['Generative AI', 'Agentic AI', 'RAG', 'Prompt engineering', 'LLM APIs'],
    },
    {
      label: 'Tools & platforms',
      items: ['MongoDB', 'Firebase', 'Supabase', 'Git & GitHub', 'Stitch tool', 'Jupyter Notebook'],
    },
    {
      label: 'Core fundamentals',
      items: ['Data structures & algorithms', 'DBMS', 'Python problem solving'],
    },
  ],
  projects: [
    {
      slug: 'nyay-ai',
      number: '01',
      name: 'Nyay-AI',
      type: 'Multilingual legal assistant',
      description:
        'Making legal information easier to access. Nyay-AI helps people explore legal guidance in six languages, including English, Hindi, Tamil, Malayalam, and Telugu.',
      detail:
        'Its document analyzer reads PDFs, DOCX files, and images to surface potentially unfair clauses and hidden fees, then returns structured findings with a 0–100 risk score.',
      stack: ['FastAPI', 'React', 'LangChain', 'FAISS', 'Firebase', 'Supabase', 'Groq / OpenAI / Gemini', 'Whisper', 'EasyOCR'],
      accent: 'purple',
      icon: 'justice',
    },
    {
      slug: 'rti-assistant',
      number: '02',
      name: 'AI-powered RTI assistant',
      type: 'Smart India Hackathon 2026',
      description:
        'Explored an AI assistant for drafting RTI applications, with multilingual NLP and OCR to make the process more accessible to people using regional languages.',
      detail:
        'The concept grew from researching government datasets and RTI platforms to identify practical opportunities for AI-assisted citizen services.',
      stack: ['AI', 'Multilingual NLP', 'OCR', 'Citizen services'],
      accent: 'cyan',
      icon: 'civic',
    },
    {
      slug: 'road-safety',
      number: '03',
      name: 'Road safety platform',
      type: 'IIT Madras Road Safety Hackathon · 2026',
      description:
        'Led a 10-member team building a full-stack Android application focused on road-safety compliance and driver awareness.',
      detail:
        'Combined Gemini AI and OCR for challan processing with intelligent route planning, compliance tracking, and a gamified driver-learning experience.',
      stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Gemini AI', 'OCR'],
      accent: 'amber',
      icon: 'road',
    },
  ],
  recognitions: [
    {
      title: '2nd place · first semester',
      detail: 'Recognized for academic performance.',
      mark: '02',
    },
    {
      title: 'AWS Academy Cloud Foundations',
      detail: 'Cloud foundations certification.',
      mark: 'AWS',
    },
    {
      title: 'HackerRank · Python',
      detail: 'Silver badge in Python problem solving.',
      mark: 'HR',
    },
  ],
  certificates: [
    {
      title: 'AWS Academy Cloud Foundations',
      issuer: 'AWS Academy',
      detail: 'Cloud foundations certification.',
    },
  ],
  hackathons: [
    {
      time: '2026',
      title: 'Smart India Hackathon',
      project: 'AI-powered RTI assistant',
      detail: 'Designed an assistant concept for automated RTI drafting, exploring multilingual NLP and OCR for regional-language accessibility.',
      slug: 'rti-assistant',
    },
    {
      time: '2026',
      title: 'IIT Madras Road Safety Hackathon',
      project: 'Road safety platform',
      detail: 'Led a 10-member team building an Android application for road-safety compliance and driver awareness.',
      slug: 'road-safety',
    },
    {
      time: 'Collaborative hackathon',
      title: 'OpenAI × NamasteDev',
      project: 'Nyay-AI',
      detail: 'Built a multilingual legal assistant and document analyzer for more accessible legal information.',
      slug: 'nyay-ai',
    },
  ],
  languages: ['English', 'Hindi', 'Telugu', 'Malayalam', 'Tamil'],
} as const
