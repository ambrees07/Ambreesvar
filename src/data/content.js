// All factual resume content — single source of truth
// Nothing here is invented. Every fact comes from the approved resume.

export const identity = {
  name: 'AMBREESVAR',
  lastName: 'S.',
  fullName: 'Ambreesvar S',
  role: 'Marketing Automation Trainee',
  tagline: 'Developer · Data Scientist · Automation Builder',
  statement: 'I build intelligent digital experiences where data, code, automation, and design come together.',
  email: 'ambreesvar21@gmail.com',
  phone: '77086 90707',
  location: 'Chennai, Tamil Nadu',
  resumeFile: '/Ambreesvar_S_Resume.pdf',
};

export const experience = [
  {
    id: 'eloqua',
    title: 'Marketing Automation Trainee',
    company: 'ESG Sentinel Pvt. Ltd.',
    platform: 'Oracle Eloqua',
    period: 'Dec 2025 – Present',
    active: true,
    capabilities: [
      { label: 'Campaign Automation', description: 'Planned and executed end-to-end multi-channel marketing campaigns in Oracle Eloqua.' },
      { label: 'Email Experience', description: 'Designed and built responsive HTML email templates and automated nurture programs.' },
      { label: 'Landing Pages', description: 'Created and published high-converting landing pages using Eloqua\'s Builder.' },
      { label: 'Audience Segmentation', description: 'Configured audience segmentation, lead scoring models, and program canvases.' },
      { label: 'A/B Testing', description: 'Ran A/B tests on subject lines, CTAs, and page layouts, tracked via Insight dashboards.' },
      { label: 'Analytics', description: 'Tracked campaign performance via Insight dashboards and reporting tools.' },
    ],
  },
  {
    id: 'mapol',
    title: 'Web Developer',
    company: 'Mapol Business Solutions Pvt. Ltd.',
    platform: null,
    period: 'Apr 2025 – Nov 2025',
    active: false,
    capabilities: [
      { label: 'Responsive Development', description: 'Developed responsive web interfaces for a logistics management platform using HTML, CSS, and JS.' },
      { label: 'UI/UX Implementation', description: 'Translated UI/UX wireframes into functional, cross-browser web pages.' },
      { label: 'Dashboard Development', description: 'Built interactive dashboard components for real-time logistics tracking via backend APIs.' },
      { label: 'Performance Optimization', description: 'Conducted usability testing and optimized page performance.' },
    ],
  },
];

export const projects = [
  {
    id: 'audio-diarization',
    number: '01',
    title: 'Audio Diarization',
    subtitle: 'PyAnnote',
    description: 'Speaker identification pipeline processing 100+ audio samples with ~15% improvement in diarization accuracy.',
    tech: ['Python', 'PyAnnote', 'Librosa', 'NumPy'],
    stats: [
      { label: 'Audio Samples', value: '100+' },
      { label: 'Accuracy Improvement', value: '~15%' },
    ],
  },
  {
    id: 'cloudburst',
    number: '02',
    title: 'Cloudburst Prediction',
    subtitle: 'Machine Learning',
    description: 'Machine learning project analyzing 10,000+ meteorological records to classify cloudburst risk.',
    tech: ['Pandas', 'NumPy', 'Scikit-Learn'],
    stats: [
      { label: 'Records Analyzed', value: '10,000+' },
      { label: 'Models', value: 'Logistic Regression, Random Forest' },
    ],
  },
];

export const skills = {
  center: 'MY STACK',
  domains: [
    {
      label: 'Data Science',
      items: ['EDA', 'Predictive Modeling', 'Feature Engineering', 'Model Evaluation'],
    },
    {
      label: 'Machine Learning',
      items: ['ML Algorithms', 'Scikit-Learn', 'Random Forest', 'Logistic Regression'],
    },
    {
      label: 'Python',
      items: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
    },
    {
      label: 'JavaScript',
      items: ['HTML5/CSS3', 'Responsive Design', 'React'],
    },
    {
      label: 'SQL',
      items: ['MySQL', 'Database Design'],
    },
    {
      label: 'Oracle Eloqua',
      items: ['Campaign Architecture', 'Email Design', 'Landing Pages', 'Audience Segmentation'],
    },
    {
      label: 'Analytics',
      items: ['Power BI', 'Reporting & Analytics', 'Excel (Pivot/Query)'],
    },
    {
      label: 'UI/UX',
      items: ['UI/UX Prototyping', 'Responsive Design'],
    },
    {
      label: 'Tools',
      items: ['Jupyter Notebook', 'VS Code', 'Git'],
    },
  ],
};

export const certifications = [
  'AWS Cloud Practitioner',
  'NPTEL — Internet of Things',
  'Coursera — Machine Learning for All',
  'Best PowerPoint Presentation',
];

export const education = [
  {
    degree: 'B.Tech',
    field: 'Computer Science & Business Systems',
    institution: 'K. Ramakrishnan College of Engineering',
    period: '2021 – 2025',
    score: 'CGPA: 7.12',
    primary: true,
  },
  {
    degree: 'HSC',
    field: null,
    institution: 'SBM Jay Tech International School',
    period: null,
    score: '78.6%',
    primary: false,
  },
  {
    degree: 'SSLC',
    field: null,
    institution: 'Vidyaa Vikas International School',
    period: null,
    score: '71%',
    primary: false,
  },
];

export const process = [
  'DATA',
  'UNDERSTAND',
  'DESIGN',
  'BUILD',
  'AUTOMATE',
  'OPTIMIZE',
];

export const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];
