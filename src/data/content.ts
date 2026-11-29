// All copy below is verified from somyalifesciences.com only.
// lifesciences.xlsx is a COMPETITOR list (13 firms) — none of its names,
// emails, links, stats or claims appear anywhere on this site.

export const IMG = {
  hero: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=2000&auto=format&fit=crop',
  intro:
    'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1400&auto=format&fit=crop',
  introSmall:
    'https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=900&auto=format&fit=crop',
  clinical:
    'https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=1400&auto=format&fit=crop',
  regulatory:
    'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1400&auto=format&fit=crop',
  devices:
    'https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1400&auto=format&fit=crop',
  pharma:
    'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?q=80&w=1400&auto=format&fit=crop',
  biotech:
    'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?q=80&w=1400&auto=format&fit=crop',
  diagnostics:
    'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?q=80&w=1400&auto=format&fit=crop',
  biomedicine:
    'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1400&auto=format&fit=crop',
}

export const COLLAGE = [
  {
    src: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=1200&auto=format&fit=crop',
    alt: 'Researcher looking through a microscope in a laboratory',
    label: 'Laboratory research',
    x: -150, y: -90, rotate: -7,
  },
  {
    src: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=1200&auto=format&fit=crop',
    alt: 'Scientist working with samples in a blue-lit laboratory',
    label: 'Clinical research',
    x: 150, y: -110, rotate: 6,
  },
  {
    src: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?q=80&w=1200&auto=format&fit=crop',
    alt: 'Laboratory test tubes held up for analysis',
    label: 'Diagnostics',
    x: -170, y: 60, rotate: 5,
  },
  {
    src: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1200&auto=format&fit=crop',
    alt: 'Medical team at work in a clinical setting',
    label: 'Healthcare professionals',
    x: 170, y: 70, rotate: -6,
  },
  {
    src: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1200&auto=format&fit=crop',
    alt: 'Doctor consulting with a patient',
    label: 'Patient care',
    x: -40, y: -150, rotate: 3,
  },
  {
    src: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?q=80&w=1200&auto=format&fit=crop',
    alt: 'Biotechnology laboratory work',
    label: 'Biotechnology',
    x: 30, y: 140, rotate: -4,
  },
]

export type Expertise = {
  id: string
  no: string
  title: string
  short: string
  body: string
  docs: string[]
  image: string
  imageAlt: string
}

export const EXPERTISE: Expertise[] = [
  {
    id: 'clinical-trials',
    no: '01',
    title: 'Clinical Trials',
    short: 'Translation that keeps the trial — and the patient — understood.',
    body: 'Somya Life Sciences has expertise in translation of clinical research for new drugs and research in human subjects — population and community studies, markers of disease presence, stiffness or improvement, case series, case-control studies and cross-sectional studies. A clinical trial confirms the safety and effectiveness of a new pharmaceutical or medical device before it is affirmed by the regulatory authorities, so the translation has to carry the science, the terminology and the intended audience — not just the grammar.',
    docs: ['Clinical Trial Research', 'Informed Consent Form', 'Patient Information Leaflet', 'Patient Information Sheet', 'Investigator Brochures', 'Case Report Form', 'Clinical Study Report', 'Scale', 'QOL Questionnaire', 'Oncology', 'Cognitive De-briefing'],
    image: IMG.clinical,
    imageAlt: 'Scientist working with samples in a laboratory',
  },
  {
    id: 'pharmaceutical',
    no: '02',
    title: 'Pharmaceutical Translation',
    short: 'Technically accurate translation for pharma, from research to launch.',
    body: 'Whether you are a Pharmaceutical, Biotech, Bio-pharmaceutical, Clinical Trials Organization, Regulatory, Contract Research or Manufacturing provider, Somya provides high quality, technically accurate document translation services at competitive rates — and done quickly. Medication names and the proceedings of operations are transcribed with particular care, never paraphrased away.',
    docs: ['Pharmaceuticals', 'Bio-pharmaceuticals', 'Contract Research', 'CRO', 'Healthcare Marketing'],
    image: IMG.pharma,
    imageAlt: 'Pharmaceutical laboratory test tubes',
  },
  {
    id: 'biotechnology',
    no: '03',
    title: 'Biotechnology',
    short: 'Specialist language for a field where precision is the product.',
    body: 'Somya provides translation services for diverse LifeScience areas including biotechnology, food processing, pharmaceuticals and biomedicine — delivered by translators who are scientifically educated and belong to the medical domain, with review by native speakers of the target language for each project.',
    docs: ['Biotechnology Translations', 'Healthcare Translations', 'Life Science Divisions'],
    image: IMG.biotech,
    imageAlt: 'Biotechnology laboratory work',
  },
  {
    id: 'biomedicine',
    no: '04',
    title: 'Biomedicine',
    short: 'Medical and scientific documents translated with their meaning intact.',
    body: 'Somya transcribes medical and scientific questionnaires, clinical protocol synopses, medical evaluation forms, medical and scientific articles and trial contracts — with fidelity as well as the originality of the documents. Translation review is done with the assistance and expertise of the best professionals, along with the proficiency of native speakers of the target language.',
    docs: ['Medical / Scientific Questionnaires', 'Clinical Protocol Synopsis', 'Medical Evaluation Forms', 'Medical / Scientific Articles', 'Trial Contracts'],
    image: IMG.biomedicine,
    imageAlt: 'Doctor consulting with a patient',
  },
  {
    id: 'medical-devices',
    no: '05',
    title: 'Medical Devices',
    short: 'Clear, compliant language for devices that touch human lives.',
    body: 'Medical devices and drugs impact human beings directly, which is why clinical trials — and the translation of everything around them — are an indispensable part of developing a healthcare-related item. Somya translates device and clinical research material with the technical terms and the audience in mind, so the essence of the original document stays true.',
    docs: ['Medical Devices', 'Clinical Research', 'Medical Publishing'],
    image: IMG.devices,
    imageAlt: 'Medical team at work in a clinical setting',
  },
  {
    id: 'regulatory',
    no: '06',
    title: 'Regulatory Documentation',
    short: 'Documentation translated for the scrutiny it will actually face.',
    body: 'Translating medical documents depends not only on grammatical accuracy but on a clear perception and understanding of the theme, the technical terms and huge experience. Different types of documents have separate audiences — Somya keeps the target audience in mind on every project, so regulatory and clinical documentation reads as it was meant to, in the target language.',
    docs: ['Investigator Brochures', 'Clinical Study Report', 'Case Report Form', 'Regulatory Documentation'],
    image: IMG.regulatory,
    imageAlt: 'Regulatory documentation and planning documents on a desk',
  },
  {
    id: 'diagnostics',
    no: '07',
    title: 'Clinical & Molecular Diagnostics',
    short: 'Diagnostic language where a single term changes the result.',
    body: 'For Clinical or Molecular Diagnostic providers, Somya provides high quality, technically accurate document translation services at competitive rates and done quickly — backed by a translation quality system, a distinct approach to translation risk management, and review by scientifically educated translators.',
    docs: ['Clinical Diagnostics', 'Molecular Diagnostics', 'Diagnostic Documentation'],
    image: IMG.diagnostics,
    imageAlt: 'Diagnostic research imagery',
  },
]

export type Service = {
  id: string
  no: string
  title: string
  group: 'Documents' | 'Spoken & Sound' | 'Digital & Design'
  body: string
  points: string[]
  image: string
  imageAlt: string
}

export const SERVICES: Service[] = [
  {
    id: 'translation',
    no: '01',
    title: 'Translation',
    group: 'Documents',
    body: 'Quick and accurate translation services in up to 100 languages, with the assistance of experienced and professional translators who have been contributing to this field for a long time — enabling error-free translation projects within the stipulated time. Somya offers 100% professional human-generated translation for documents, websites, software applications and audio-video.',
    points: ['Up to 100 languages', 'Error-free delivery within the stipulated time', 'Names of medications transcribed with particular care'],
    image: IMG.regulatory,
    imageAlt: 'Translation documents on a desk',
  },
  {
    id: 'content-writing',
    no: '02',
    title: 'Content Writing',
    group: 'Documents',
    body: 'A well communicated message generates more leads, and thus more profit. Somya strives to give customers an effective message — content writing covers website copy, company profiles, content for mailers and flyers, writing for catalogues and manuals, as well as copy editing.',
    points: ['Websites and company profiles', 'Mailers, flyers, catalogues and manuals', 'Copy editing'],
    image: IMG.intro,
    imageAlt: 'Healthcare professional reviewing content on a tablet',
  },
  {
    id: 'interpretation',
    no: '03',
    title: 'Interpretation',
    group: 'Spoken & Sound',
    body: 'Expert interpreters with years of experience in their respective fields ensure that your expectations are understood and met with dutifully — including conference interpretation, executed smoothly by interpreters with sharp knowledge of medical terms.',
    points: ['Conference interpretation', 'Medical terminology expertise', 'Years of field experience'],
    image: IMG.biomedicine,
    imageAlt: 'Doctor consulting with a patient',
  },
  {
    id: 'audio-video',
    no: '04',
    title: 'Audio & Video Localization',
    group: 'Spoken & Sound',
    body: 'Multi-lingual voice over services in various languages. Somya wishes to live up to your company\u2019s reputation and assures results beyond your expectations.',
    points: ['Multi-lingual voice over', 'Audio and video localization', 'Delivered to your company\u2019s standard'],
    image: IMG.devices,
    imageAlt: 'Medical team at work',
  },
  {
    id: 'editing',
    no: '05',
    title: 'Editing & Proofreading',
    group: 'Documents',
    body: 'Accuracy and precision is what Somya promises in all its projects. Editing and proofreading is done so as to make it sound authentic and understandable — and not a mere translation.',
    points: ['Authentic, understandable target text', 'Accuracy and precision on every project', 'Native-speaker review'],
    image: IMG.clinical,
    imageAlt: 'Scientist reviewing samples in a laboratory',
  },
  {
    id: 'subtitling',
    no: '06',
    title: 'Subtitling',
    group: 'Spoken & Sound',
    body: 'Somya maintains the authenticity of your audio and visual so that it is made understandable to the foreign audience — without replacing the original soundtrack. The result is highly effective and efficient.',
    points: ['Original soundtrack preserved', 'Authentic audio and visual', 'Made understandable to foreign audiences'],
    image: IMG.pharma,
    imageAlt: 'Laboratory test tubes',
  },
  {
    id: 'dtp',
    no: '07',
    title: 'DTP — Desktop Publishing',
    group: 'Digital & Design',
    body: 'Through the usage of major DTP software like PageMaker, Illustrator and Photoshop, your text is transformed to yield an effective copy.',
    points: ['PageMaker, Illustrator, Photoshop', 'Print-ready, effective copy', 'Layout preserved across languages'],
    image: IMG.biotech,
    imageAlt: 'Desktop publishing and design work',
  },
  {
    id: 'web-localization',
    no: '08',
    title: 'Web Designing and Localization',
    group: 'Digital & Design',
    body: 'After careful comprehension of the client\u2019s requirements, Somya delivers results in accordance with their expectations — websites and software localized, not just translated.',
    points: ['Website localization', 'Software localization', 'Built around the client\u2019s requirements'],
    image: IMG.diagnostics,
    imageAlt: 'Digital diagnostics imagery',
  },
  {
    id: 'seo',
    no: '09',
    title: 'SEO Services',
    group: 'Digital & Design',
    body: 'An effective message will reach your target audience only with SEO to your advantage. Somya will make sure your business is visible to your niche market, in a cost-effective way.',
    points: ['Visible to your niche market', 'Cost-effective', 'Your message, reaching its audience'],
    image: IMG.introSmall,
    imageAlt: 'Researcher at a microscope',
  },
]

export const CATEGORISED = [
  'Websites — Professional / Consumer',
  'Software and Hardware',
  'Promotional Materials',
  'Marketing Collateral',
  'eLearning',
  'Multimedia',
  'Sales Training',
  'Patient Education (CMI and PHI)',
]

export const INDUSTRIES = [
  { name: 'Pharmaceuticals', note: 'From research to product launch.' },
  { name: 'Biotechnology', note: 'Specialist language, scientifically grounded.' },
  { name: 'Healthcare', note: 'Care that crosses language barriers.' },
  { name: 'Clinical Research', note: 'Trials, protocols and patient materials.' },
  { name: 'Medical Devices', note: 'Documentation for devices that touch lives.' },
  { name: 'Diagnostics', note: 'Clinical and molecular diagnostics.' },
  { name: 'Biomedicine', note: 'Medical and scientific literature.' },
  { name: 'Contract Research / CRO', note: 'Research partners, served accurately.' },
  { name: 'Medical Publishing', note: 'Articles and literature, faithfully rendered.' },
  { name: 'Food Processing', note: 'Life-science translation beyond the clinic.' },
]

export const WHY = [
  { title: 'Timely completion', body: 'The deadline assigned by the client is efficiently met with.' },
  { title: 'Uniform attention', body: 'Uniform attention and priority given to each project, irrespective of its size and type.' },
  { title: '24×7 availability', body: 'Services available 24×7 to ensure the convenience of international clients.' },
  { title: 'Latest tools', body: 'Utilisation of the latest tools, software and equipment, yielding results that are optimum.' },
  { title: 'Native translators', body: 'The assistance and expertise of professional and highly trained native language translators, implemented for each individual project.' },
  { title: 'Research first', body: 'Extensive research and development undertaken before the commencement of a new project.' },
  { title: 'Affordable pricing', body: 'Affordable pricing, without compromising on the overall quality of the services rendered.' },
  { title: 'European & Asian languages', body: 'Services in European and Asian languages are provided worldwide.' },
  { title: 'Translator per project', body: 'A translator is assigned keeping the demand of each project in mind.' },
  { title: 'Attention to detail', body: 'Attention to detail is given. We believe in being precise and accurate.' },
  { title: 'Client retention', body: 'Utmost emphasis given to client satisfaction and retention — primarily why we were able to expand our business.' },
  { title: 'Technology + expertise', body: 'An amalgamation of innovative technology and expertise is assured, for results that exceed your expectations.' },
]

export const OFFICES = [
  {
    city: 'New Delhi — Headquarters',
    address: 'Plot No. A-52, Second Floor, Pandav Nagar Main Market, Opp. Mother Dairy, Delhi — 110092 (India)',
    phone: '+91-11-22486881, +91-11-43061918',
    fax: 'Fax: +91-11-43061917',
  },
  {
    city: 'Mumbai — Branch Office',
    address: '1452, 14th Floor, D Wing, Empire Tower, Reliable Cloud City, Thane-Belapur Road, Airoli (E), Navi Mumbai, Maharashtra — 400708 (India)',
    phone: '+91-8452949431',
    fax: 'Fax: +91-11-43061917',
  },
  {
    city: 'Noida — Branch Office',
    address: 'B 601, 6th Floor, Tower B, Grandslam i Thum, Sector-62, Noida — 201301 (India)',
    phone: '+91-120-6618020, +91-120-6618021',
    fax: 'Fax: +91-11-43061917',
  },
]

export const NAV = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Industries', to: '/#industries' },
  { label: 'Expertise', to: '/#expertise' },
  { label: 'Contact', to: '/contact' },
]
