export type CaseStudy = {
  slug: string
  eyebrow: string
  title: string
  subtitle: string
  visual: 'legal' | 'civic' | 'road'
  problem: string
  response: string
  features: { title: string; detail: string }[]
  implementation: { label: string; value: string }[]
  facts: { value: string; label: string }[]
  note: string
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
]

export function getCaseStudy(slug: string | undefined) {
  return caseStudies.find((study) => study.slug === slug)
}
