// All copy below is verified from somyalifesciences.com only.
// lifesciences.xlsx is a COMPETITOR list (13 firms) — none of its names,
// emails, links, stats or claims appear anywhere on this site.

export const IMG = {
  hero: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=2000&auto=format&fit=crop',
  /** Hero still-life: volumetric + Erlenmeyer flasks on a white sweep
   * (Unsplash, free licence). Multiply-blended into the cream in the hero
   * so it reads as a studio cut-out. Base URL — width is added per srcset. */
  heroStill: 'https://images.unsplash.com/photo-1554475900-0a0350e3fc7b?q=80&auto=format&fit=crop',
  intro:
    'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1400&auto=format&fit=crop',
  introSmall:
    'https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=900&auto=format&fit=crop',
  /** Our Company spread (Unsplash, free licence). Base URLs — size added per use.
   * Review: reviewer marking up printed documents in red pen.
   * Interp: interpreters on headsets. Chart: doctor writing on a medical chart. */
  introReview: 'https://images.unsplash.com/photo-1610188794377-d6f20e81a929?q=80&auto=format&fit=crop',
  introInterp: 'https://images.unsplash.com/photo-1626863905121-3b0c0ed7b94c?q=80&auto=format&fit=crop',
  introChart: 'https://images.unsplash.com/photo-1758691461990-03b49d969495?q=80&auto=format&fit=crop',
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
    alt: 'Detailed 3D model of a virus particle',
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
    alt: 'Hands typing on a laptop with a stethoscope resting nearby',
    label: 'Patient care',
    x: -40, y: -150, rotate: 3,
  },
  {
    src: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?q=80&w=1200&auto=format&fit=crop',
    alt: 'Anatomical model of a human heart',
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
    short: 'Consent, protocols, patients — every word understood, every record trusted.',
    body: 'Somya translates clinical research for new drugs and studies in human subjects — population and community studies, markers of disease, case series, case-control and cross-sectional studies. A trial confirms a drug or device is safe and effective before regulators approve it, so the translation must carry the science, the terminology and the audience — not just the grammar.',
    docs: ['Clinical Trial Research', 'Informed Consent Form', 'Patient Information Leaflet', 'Patient Information Sheet', 'Investigator Brochures', 'Case Report Form', 'Clinical Study Report', 'Scale', 'QOL Questionnaire', 'Oncology', 'Cognitive De-briefing'],
    image: IMG.clinical,
    imageAlt: 'Scientist working with samples in a laboratory',
  },
  {
    id: 'pharmaceutical',
    no: '02',
    title: 'Pharmaceutical Translation',
    short: 'From the first study to the launch pack — pharma, word for word, term for term.',
    body: 'Whether you are a pharmaceutical, biotech, bio-pharmaceutical, clinical trials, regulatory, contract research or manufacturing provider, Somya delivers high-quality, technically accurate translation at competitive rates — and done quickly. Medication names and operation proceedings are transcribed with particular care, never paraphrased away.',
    docs: ['Pharmaceuticals', 'Bio-pharmaceuticals', 'Contract Research', 'CRO', 'Healthcare Marketing'],
    image: IMG.pharma,
    imageAlt: 'Pharmaceutical laboratory test tubes',
  },
  {
    id: 'biotechnology',
    no: '03',
    title: 'Biotechnology',
    short: 'Where one wrong term changes the result, the language has to be exact.',
    body: 'Somya translates for biotechnology, food processing, pharmaceuticals and biomedicine — with translators who are scientifically educated and belong to the medical domain. Every project is reviewed by native speakers of the target language.',
    docs: ['Biotechnology Translations', 'Healthcare Translations', 'Life Science Divisions'],
    image: IMG.biotech,
    imageAlt: 'Biotechnology laboratory work',
  },
  {
    id: 'biomedicine',
    no: '04',
    title: 'Biomedicine',
    short: 'Questionnaires, articles, contracts — the meaning arrives intact, not just the words.',
    body: 'Somya transcribes medical and scientific questionnaires, clinical protocol synopses, medical evaluation forms, scientific articles and trial contracts — with fidelity as well as the originality of the documents. Review comes from the best professionals and native speakers of the target language.',
    docs: ['Medical / Scientific Questionnaires', 'Clinical Protocol Synopsis', 'Medical Evaluation Forms', 'Medical / Scientific Articles', 'Trial Contracts'],
    image: IMG.biomedicine,
    imageAlt: 'Doctor consulting with a patient',
  },
  {
    id: 'medical-devices',
    no: '05',
    title: 'Medical Devices',
    short: 'Devices touch people directly. Their words have to be just as careful.',
    body: 'Medical devices and drugs impact human beings directly, so clinical trials — and the translation of everything around them — are indispensable in developing a healthcare item. Somya translates device and clinical research material with the technical terms and the audience in mind, so the essence of the original stays true.',
    docs: ['Medical Devices', 'Clinical Research', 'Medical Publishing'],
    image: IMG.devices,
    imageAlt: 'Medical team at work in a clinical setting',
  },
  {
    id: 'regulatory',
    no: '06',
    title: 'Regulatory Documentation',
    short: 'Written for the reader who will check it hardest — the regulator.',
    body: 'Translating medical documents depends not only on grammatical accuracy but on a clear perception of the theme, the technical terms and huge experience. Different documents have separate audiences, and Somya keeps the target audience in mind on every project.',
    docs: ['Investigator Brochures', 'Clinical Study Report', 'Case Report Form', 'Regulatory Documentation'],
    image: IMG.regulatory,
    imageAlt: 'Regulatory documentation and planning documents on a desk',
  },
  {
    id: 'diagnostics',
    no: '07',
    title: 'Clinical & Molecular Diagnostics',
    short: 'A diagnosis hangs on a term. We translate like it does.',
    body: 'For clinical or molecular diagnostic providers, Somya provides high-quality, technically accurate translation at competitive rates — and done quickly. It is backed by a translation quality system, a distinct approach to translation risk management, and review by scientifically educated translators.',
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
  /** Object shot on a white sweep (Unsplash, free licence), cut out on the
   * services carousel disc. Base URL - size is added where it is used. */
  cutout: string
  cutoutAlt: string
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
    cutout: 'https://images.unsplash.com/photo-1599930113854-d6d7fd521f10?q=80&auto=format&fit=crop',
    cutoutAlt: 'Desk globe',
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
    cutout: 'https://images.unsplash.com/photo-1526459181387-e472f440e31c?q=80&auto=format&fit=crop',
    cutoutAlt: 'Vintage typewriter',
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
    cutout: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&auto=format&fit=crop',
    cutoutAlt: 'Over-ear headphones',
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
    cutout: 'https://images.unsplash.com/photo-1620245446020-879dc5cf2414?q=80&auto=format&fit=crop',
    cutoutAlt: 'Studio microphone on a stand',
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
    cutout: 'https://images.unsplash.com/photo-1686165863154-b8f9d69add82?q=80&auto=format&fit=crop',
    cutoutAlt: 'Reading glasses',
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
    cutout: 'https://images.unsplash.com/photo-1682130301125-5b63bbf93241?q=80&auto=format&fit=crop',
    cutoutAlt: 'Film clapperboard',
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
    cutout: 'https://images.unsplash.com/photo-1527697911963-20cb424e9608?q=80&auto=format&fit=crop',
    cutoutAlt: 'Drawing tablet and stylus',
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
    cutout: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&auto=format&fit=crop',
    cutoutAlt: 'Open laptop',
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
    cutout: 'https://images.unsplash.com/photo-1617601277530-93e14ca78db8?q=80&auto=format&fit=crop',
    cutoutAlt: 'Coin-operated viewing binoculars',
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
  { name: 'Pharmaceuticals', note: 'Research, trials, launch — the whole journey, in every language.' },
  { name: 'Biotechnology', note: 'Language grounded in the science, not guessed at.' },
  { name: 'Healthcare', note: 'Care that reaches patients in their own language.' },
  { name: 'Clinical Research', note: 'The trial, the protocol, the patient — all understood.' },
  { name: 'Medical Devices', note: 'Words for devices that touch lives.' },
  { name: 'Diagnostics', note: 'Where a term can change a result.' },
  { name: 'Biomedicine', note: 'Literature that keeps its meaning.' },
  { name: 'Contract Research / CRO', note: 'For the partners who run the research.' },
  { name: 'Medical Publishing', note: 'Articles rendered faithfully, term by term.' },
  { name: 'Food Processing', note: 'Beyond the clinic, still exact.' },
]

export const WHY = [
  { title: 'Timely completion', body: 'Your deadline is met — efficiently, every time.' },
  { title: 'Uniform attention', body: 'Small job or large, every project gets the same attention and priority.' },
  { title: '24×7 availability', body: 'Round the clock, so international clients are never waiting on a time zone.' },
  { title: 'Latest tools', body: 'The latest tools and software, used properly — so the result is the best it can be.' },
  { title: 'Native translators', body: 'Professional, highly trained native translators — chosen for each individual project.' },
  { title: 'Research first', body: 'Research and preparation before a project starts, not after.' },
  { title: 'Affordable pricing', body: 'Fair pricing, with no cut to the quality of the work.' },
  { title: 'European & Asian languages', body: 'European and Asian languages, delivered worldwide.' },
  { title: 'Translator per project', body: 'The translator is matched to what your project actually demands.' },
  { title: 'Attention to detail', body: 'Detail, checked. Precision is the point — we believe in being accurate.' },
  { title: 'Client retention', body: 'Clients stay because the work is right. That is how we grew.' },
  { title: 'Technology + expertise', body: 'New technology plus real expertise — so the result beats what you expected.' },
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
