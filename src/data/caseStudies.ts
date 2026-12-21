export type CaseStudy = {
  slug: string
  eyebrow: string
  title: string
  subtitle: string
  category?: string
  visual: 'legal' | 'civic' | 'road' | 'ml' | 'automation'
  problem: string
  response: string
  features: { title: string; detail: string }[]
  implementation: { label: string; value: string }[]
  facts: { value: string; label: string }[]
  note: string
  repository?: string
  draftRequirements?: string[]
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'nyay-ai',
    eyebrow: 'CASE STUDY 01 · MULTILINGUAL LEGAL AI',
    title: 'Nyay-AI',
    subtitle: 'A clearer path through legal language.',
    visual: 'legal',
    problem:
      'Legal guidance and document language can be difficult to navigate. Nyay-AI was built to make legal information more accessible to people across languages and to help them understand documents before they act.',
    response:
      'A full-stack multilingual legal assistant that combines conversational guidance with an AI-powered document analyzer.',
    features: [
      { title: 'Multilingual guidance', detail: 'Designed to support six languages, including English, Hindi, Tamil, Malayalam, Telugu, and more.' },
      { title: 'Document understanding', detail: 'Processes PDF, DOCX, and image uploads. EasyOCR and Whisper are included in the listed project stack.' },
      { title: 'Clause review', detail: 'Surfaces hidden fees and potentially unfair or illegal clauses for closer attention.' },
      { title: 'Structured risk analysis', detail: 'Returns structured JSON and a document risk score on a 0–100 scale.' },
    ],
    implementation: [
      { label: 'Application', value: 'FastAPI · React' },
      { label: 'Retrieval & orchestration', value: 'LangChain · FAISS' },
      { label: 'Platform services', value: 'Firebase · Supabase' },
      { label: 'Model APIs', value: 'Groq · OpenAI · Gemini' },
      { label: 'Document & speech', value: 'EasyOCR · Whisper' },
    ],
    facts: [
      { value: '06', label: 'target languages' },
      { value: 'PDF · DOCX · image', label: 'document inputs' },
      { value: '0–100', label: 'risk score scale' },
    ],
    note: 'Developed at the OpenAI × NamasteDev Collaborative Hackathon. This project provides informational assistance, not legal representation.',
  },
  {
    slug: 'rti-assistant',
    eyebrow: 'CASE STUDY 02 · CIVIC TECHNOLOGY',
    title: 'AI-powered RTI assistant',
    subtitle: 'Making the first draft easier to begin.',
    visual: 'civic',
    problem:
      'Preparing a Right to Information application can be unfamiliar, and language barriers can make the process less accessible to regional-language speakers.',
    response:
      'An AI assistant concept for automated RTI application drafting, explored as part of Smart India Hackathon 2026.',
    features: [
      { title: 'Guided drafting', detail: 'Helps shape a request into an RTI application draft.' },
      { title: 'Regional-language exploration', detail: 'Explores multilingual NLP as a route to broader citizen accessibility.' },
      { title: 'Document processing', detail: 'Investigates OCR for reading and processing relevant documents.' },
      { title: 'Grounded research', detail: 'Researches government datasets and RTI platforms to identify practical opportunities.' },
    ],
    implementation: [
      { label: 'Language layer', value: 'Multilingual NLP' },
      { label: 'Document layer', value: 'OCR exploration' },
      { label: 'Research inputs', value: 'Government datasets · RTI platforms' },
    ],
    facts: [
      { value: '2026', label: 'Smart India Hackathon' },
      { value: 'Drafting', label: 'primary workflow' },
      { value: 'Regional', label: 'language focus' },
    ],
    note: 'The resume describes this as a designed assistant and technology exploration; no production deployment or adoption figures are claimed.',
  },
  {
    slug: 'road-safety',
    eyebrow: 'CASE STUDY 03 · ROAD SAFETY',
    title: 'Road safety platform',
    subtitle: 'A connected toolkit for safer journeys.',
    visual: 'road',
    problem:
      'The hackathon challenge focused on improving road-safety compliance and driver awareness through a practical mobile experience.',
    response:
      'A full-stack Android application built by a 10-member team, combining compliance utilities with driver learning.',
    features: [
      { title: 'Challan processing', detail: 'Uses Gemini AI and OCR to process traffic challan information.' },
      { title: 'Route planning', detail: 'Includes intelligent route-planning functionality.' },
      { title: 'Compliance tracking', detail: 'Provides a way to track road-safety compliance.' },
      { title: 'Driver learning', detail: 'Uses gamified learning to support driver awareness.' },
    ],
    implementation: [
      { label: 'Application', value: 'React · Android' },
      { label: 'Backend', value: 'Node.js · Express.js' },
      { label: 'Data', value: 'MongoDB' },
      { label: 'AI & document processing', value: 'Gemini AI · OCR' },
    ],
    facts: [
      { value: '10', label: 'team members' },
      { value: '2026', label: 'IIT Madras hackathon' },
      { value: 'AI + OCR', label: 'challan workflow' },
    ],
    note: 'Built for the IIT Madras Road Safety Hackathon. The team size and features are taken from the supplied resume.',
  },
  {
    slug: 'iit-ml-project',
    eyebrow: 'CASE STUDY 04 · MACHINE LEARNING / DRAFT',
    title: 'IIT ML Project',
    subtitle: 'A project record awaiting verified details.',
    visual: 'ml',
    problem:
      'The project-specific problem statement was not present in the portfolio workspace or in the public project materials reviewed.',
    response:
      'This is a structured draft entry. It intentionally makes no claims about datasets, model choices, training, evaluation, results, or institutional affiliation.',
    features: [
      { title: 'Problem & objective', detail: 'Pending: the task, intended users, and target outcome.' },
      { title: 'Dataset & preparation', detail: 'Pending: dataset source, scope, preprocessing, and feature preparation.' },
      { title: 'Model & training', detail: 'Pending: algorithms, baselines, training setup, and validation strategy.' },
      { title: 'Evaluation & findings', detail: 'Pending: measured results, metrics, and conclusions.' },
    ],
    implementation: [
      { label: 'Dataset', value: 'Requires project details' },
      { label: 'Preprocessing', value: 'Requires project details' },
      { label: 'Algorithms / models', value: 'Requires project details' },
      { label: 'Training & evaluation', value: 'Requires project details' },
      { label: 'Technology stack', value: 'Requires project details' },
    ],
    facts: [
      { value: 'Pending', label: 'dataset' },
      { value: 'Pending', label: 'model / approach' },
      { value: 'Pending', label: 'evaluation results' },
    ],
    note:
      'The title was supplied by the portfolio owner, but no matching notebook, source, dataset, or project documentation was found in the website workspace or checked public project materials. No affiliation or model claims are inferred.',
    draftRequirements: [
      'Project repository, notebook, report, or other source material.',
      'Problem statement and project objective.',
      'The specific IIT, course, program, or other affiliation represented by the title.',
      'Dataset name, source, scope, and preprocessing steps.',
      'Algorithms or models considered and the machine-learning approach.',
      'Training setup, train/test split, and evaluation methodology.',
      'Actual metrics, results, findings, and limitations.',
      'Libraries, tools, and deployment details, if applicable.',
    ],
  },
  {
    slug: 'daily-weather-news-email',
    eyebrow: 'CASE STUDY 05 · PYTHON AUTOMATION',
    title: 'Daily Weather & News Email Automation',
    subtitle: 'A scheduled daily briefing assembled from weather and news APIs.',
    category: 'Python Automation | API Integration | Scheduled Workflows',
    visual: 'automation',
    problem:
      'Checking weather conditions and current news across separate services takes repeated manual effort. This workflow gathers available updates and assembles them into one email report.',
    response:
      'A Python workflow retrieves factual weather readings with Groq chat completions and browser search, requests recent articles from FreeNewsAPI, builds HTML and plain-text email, and sends it through Gmail SMTP over SSL.',
    features: [
      { title: 'Weather retrieval', detail: 'Uses Groq chat completions with the required browser_search tool. The configured model defaults to openai/gpt-oss-120b and can be overridden.' },
      { title: 'International news', detail: 'Requests recent English-language stories from FreeNewsAPI and excludes Indian stories already selected for the India section.' },
      { title: 'Indian news', detail: 'Requests recent English-language articles with the India country filter. The API may return fewer than two stories.' },
      { title: 'Report assembly', detail: 'Formats the report as both HTML and plain text, with weather readings, publication details, and original article links when available.' },
      { title: 'Email delivery', detail: 'Sends using Gmail SMTP over SSL. The repository defines SMTP defaults but does not publish delivery statistics.' },
      { title: 'Scheduled execution', detail: 'A GitHub Actions workflow supports scheduled and manual dispatch runs. Run history and delivery outcomes are not claimed here.' },
      { title: 'Configuration & diagnostics', detail: 'Validates required environment variables, raises API request errors, and logs execution steps. The report warns when either news section returns fewer than two stories.' },
    ],
    implementation: [
      { label: 'Weather / model', value: 'GROQ_API_KEY · GROQ_MODEL defaults to openai/gpt-oss-120b' },
      { label: 'News provider', value: 'FreeNewsAPI · FREENEWS_API_KEY' },
      { label: 'Report format', value: 'HTML + plain text' },
      { label: 'Email transport', value: 'Gmail SMTP over SSL · SMTP_HOST / SMTP_PORT default to smtp.gmail.com:465' },
      { label: 'Email secrets', value: 'SENDER_EMAIL · RECEIVER_EMAIL · EMAIL_APP_PASSWORD' },
      { label: 'Run settings', value: 'WEATHER_LOCATION · TIMEZONE (Asia/Kolkata by default)' },
      { label: 'Workflow', value: 'GitHub Actions · daily_report.yml · workflow_dispatch' },
    ],
    facts: [
      { value: 'Up to 2 + 2', label: 'news stories; API-dependent' },
      { value: '30 12 * * *', label: 'configured cron expression' },
      { value: 'Asia/Kolkata', label: 'workflow timezone value' },
    ],
    note:
      'The workflow YAML uses cron “30 12 * * *” with timezone “Asia/Kolkata”, while its comment and README say 11:50 AM IST. Confirm the intended schedule. No live execution or successful-delivery statistics were verified.',
    repository: 'https://github.com/likhitaa1447/weather-news-email',
  },
]

export function getCaseStudy(slug: string | undefined) {
  return caseStudies.find((study) => study.slug === slug)
}
