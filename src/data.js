// All content here comes from camsindia.ac.in (read on 20 Nov 2026).
// Edit this file to update text, numbers, people or images across the site.

// Images are stored locally in public/images (copied from camsindia.ac.in, which blocks hotlinking).

// Set to false when this becomes the official CAMS website, to remove the "Sample preview" label.
export const isSample = true;

export const college = {
  name: 'Conspi Academy of Management Studies',
  short: 'CAMS',
  tagline: 'Learn, Live & Lead',
  established: 2004,
  affiliation: 'Cochin University of Science and Technology (CUSAT)',
  logo: `/images/logo_cams.png`,
  admissionYear: '2026–27',
  applyUrl: 'https://camsindia.ac.in/apply-online/',
  address: [
    'Conspi Academy of Management Studies',
    'Pappanamcode, Malayinkizhu Main Road, Plankalamukku',
    'Industrial Estate P.O, Thiruvananthapuram – 695 019, Kerala',
  ],
  phones: [
    { label: 'Office', display: '+91 471 296 1666', tel: '+914712961666' },
    { label: 'Admissions', display: '+91 90614 72000', tel: '+919061472000' },
  ],
  whatsapp: '919497606684',
  email: 'camstvm@yahoo.in',
  mapQuery: 'Conspi Academy of Management Studies, Plankalamukku, Pappanamcode, Thiruvananthapuram',
  social: {
    instagram: 'https://www.instagram.com/officially_cams/',
    linkedin: 'https://www.linkedin.com/school/conspi-academy-of-management-studies-plankalamukku/',
  },
};

export const yearsOfExcellence = new Date().getFullYear() - college.established;

export const stats = [
  { value: college.established, label: 'Established', plain: true },
  { value: yearsOfExcellence, suffix: '+', label: 'Years of excellence' },
  { value: 96, suffix: '%', label: 'Placement record' },
  { value: 20, suffix: '', label: 'Convocations held' },
];

export const reasons = [
  {
    title: 'CUSAT affiliation',
    text: 'Earn a UGC-recognised MBA from Cochin University of Science and Technology, a NAAC A+ accredited university.',
  },
  {
    title: 'E-Lab teaching',
    text: 'Faculty record and present lectures in advance for academic approval, so every class is prepared and consistent.',
  },
  {
    title: 'Holistic development',
    text: 'News analysis sessions, soft-skills training, industry interaction, internships and leadership programmes.',
  },
  {
    title: 'Placement & internship support',
    text: 'A dedicated team and industry network helps students land internships and job offers.',
  },
  {
    title: 'Personal mentorship',
    text: 'A compact campus and student-centric culture means every student gets individual attention.',
  },
];

export const specializations = [
  { name: 'Marketing Management', text: 'Brand, sales, digital and consumer strategy.' },
  { name: 'Finance Management', text: 'Corporate finance, investments, banking and markets.' },
  { name: 'Human Resource Management', text: 'Talent, people analytics, labour law and OB.' },
  { name: 'Operations & International Logistics', text: 'Supply chain, shipping, logistics and quality.' },
];

export const curriculum = [
  {
    sem: 'Semester 1',
    courses: [
      'Management Concepts and Organizational Behaviour',
      'Statistics for Managers',
      'Managerial Economics',
      'Business Communication',
      'Financial Accounting',
      'Business Environment',
      'Indian Ethos and Business Ethics',
      'IT for Business and Management',
    ],
  },
  {
    sem: 'Semester 2',
    courses: [
      'Financial Management',
      'Marketing Management',
      'Operations Management',
      'Human Resource Management',
      'Management Accounting',
      'Business Research Methods',
      'Legal Aspects of Business',
      'Innovation and Entrepreneurship',
    ],
  },
  {
    sem: 'Semester 3',
    courses: [
      'Management Science',
      'Organizational Structure, Design and Change',
      'Business Analytics',
      'Summer Project Work',
      'Electives 1 – 4 (specialisation)',
    ],
  },
  {
    sem: 'Semester 4',
    courses: [
      'Corporate Governance and Strategic Management',
      'Environment Management',
      'Electives 5 – 7 (specialisation)',
      'Comprehensive Viva-Voce',
    ],
  },
];

export const admissionSteps = [
  { title: 'Apply online', text: 'Fill in the online application form on the CAMS admissions portal.' },
  {
    title: 'Upload documents',
    text: '10th & 12th mark sheets, graduation mark sheets, entrance scorecard, ID proof and passport photos.',
  },
  { title: 'Personal interview', text: 'Shortlisted candidates are invited for a personal interview.' },
  {
    title: 'Final selection',
    text: 'Based on entrance score, interview, work experience (if any) and extracurricular achievements.',
  },
  { title: 'Offer letter', text: 'Admission is confirmed on payment of fees and submission of all documents.' },
];

export const leaders = [
  {
    name: '(Late) Adv. M. Jayachandran Nair',
    role: 'Founder Managing Trustee',
    photo: `/images/team-1-1.jpg`,
    bio: 'Postgraduate in Mathematics and graduate in Law, he served as legal advisor to the University of Kerala and chairman of S.H.M. Engineering College, Kadakkal.',
  },
  {
    name: 'Dr. Deepu Jayachandran Nair',
    role: 'Managing Trustee',
    photo: `/images/DEEPU-JAYACHANDRAN-NAIR-1.jpg`,
    bio: 'A cardiologist at Ananthapuri Hospitals for about ten years, he instituted the JNM Scholarships in memory of his father for socially and financially backward students.',
  },
];

export const faculty = [
  {
    name: 'Dr. Venugopal C. K.',
    role: 'Dean',
    photo: `/images/Dr.-C-K.-Venugopal-.jpeg`,
    bio: 'MBA, MCA, M.Sc., PhD. About 32 years of experience; former professor at KITTS; author of six books and 100+ articles.',
  },
  {
    name: 'Dr. Deepa M. J.',
    role: 'Associate Professor',
    photo: `/images/Dr.-Deepa-M-J.png`,
    bio: 'MBA, MPhil, PhD (Madurai Kamaraj University). Specialises in Finance and HR.',
  },
  {
    name: 'Dr. Sruthi Vijayakrishnan',
    role: 'Associate Professor',
    photo: `/images/sRUTHI.jpeg`,
    bio: 'MBA, PhD, UGC NET, ICSSR Fellow. 13 years of experience; works in psychometrics.',
  },
  {
    name: 'Mr. Anil Gomez',
    role: 'Assistant Professor',
    photo: `/images/Anil-Gomez-img.jpg`,
    bio: 'M.Com, MBA (Finance), CMA Finalist.',
  },
  {
    name: 'Mr. Gokul G. Nair',
    role: 'Assistant Professor & Head – Operations',
    photo: `/images/Mr-Gokul-G-Nair-img.jpg`,
    bio: 'B.Tech (Computer Engineering), MBA (Marketing & Operations, Amity). Industry experience with HSBC India.',
  },
  {
    name: 'Mr. Vysakh Krishnan',
    role: 'Assistant Professor & Admissions Manager',
    photo: `/images/Mr.Vysakh-Krishnan.jpeg`,
    bio: 'BBA, MBA (Finance and Shipping & Logistics). Pursuing PhD.',
  },
  {
    name: 'Ms. Reshma V.',
    role: 'Assistant Professor',
    photo: `/images/reshma-img.jpg`,
    bio: 'BBA, MBA (Finance and HRM).',
  },
  {
    name: 'Mr. Anand Raveendran Nair',
    role: 'Assistant Professor & Campus Manager',
    photo: `/images/Anand-Raveendran-Nair.jpg`,
    bio: 'Corporate trainer, marketing professional and event organiser.',
  },
];

export const testimonials = [
  {
    name: 'Najmal',
    company: 'AFS Logistics, Dubai',
    photo: `/images/najmal.png`,
    quote: 'Beautiful campus memories, a superb peer group, inspirational professors…',
  },
  {
    name: 'Binu Thomas',
    company: 'Downtown Constructions, Bahrain',
    photo: `/images/binu-thomas.png`,
    quote: 'CAMS stands out among MBA colleges for its low fees and good placements.',
  },
  {
    name: 'Ameen',
    company: 'BMW – EVM Autokraft',
    photo: `/images/ameen.png`,
    quote: 'CAMS is a transformative place that offers endless opportunities and lasting connections.',
  },
];

export const alumniCompanies = [
  'AFS Logistics, Dubai',
  'Downtown Constructions, Bahrain',
  'BMW – EVM Autokraft',
  "Wolfi's, Dubai",
];

export const news = [
  {
    date: '23 May 2026',
    tag: 'Convocation',
    title: '20th Convocation Ceremony for the MBA graduating batch',
    image: `/images/20th-graduaTION-723x1024.jpeg`,
  },
  {
    date: '20 Jan 2026',
    tag: 'Conference',
    title: 'International Conference: The Rise of Gen Z Entrepreneurs',
    image: `/images/International-Conference-cams-19-1024x682.jpeg`,
    link: `/images/Conference-Proceedings-CAMS.pdf`,
    linkLabel: 'Read the proceedings',
  },
  {
    date: '20 Jan 2026',
    tag: 'Club',
    title: 'NIPM student chapter inaugurated',
    image: `/images/NIPM-student-chapter-Inauguration-2.jpeg`,
  },
  {
    date: '20 Jan 2026',
    tag: 'Social service',
    title: 'Jeevanam 2026 – student-led social service initiative',
    image: `/images/jeevanam-matter-2-768x1024.jpeg`,
  },
  {
    date: '1 Mar 2025',
    tag: 'Fest',
    title: 'Sahasra Management Fest 2025',
    image: `/images/img-2-1024x768.jpeg`,
  },
];

export const campusLife = [
  { title: 'Seminars', text: 'International and national seminars with industry leaders and academics.' },
  { title: 'Sahasra', text: 'The annual management fest and college day, run by students.' },
  { title: 'Cultural celebrations', text: 'Onam and other festivals celebrated together on campus.' },
  { title: 'CSR activities', text: 'Jeevanam, Swachh Bharat drives and outreach with local communities.' },
  { title: 'Industry visits', text: 'Adventure trips and industry visits that link the classroom to the real world.' },
  { title: 'NIPM student chapter', text: 'A professional chapter for students interested in people management.' },
];

export const gallery = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `/images/cel-${n}.jpeg`);

export const heroImages = {
  home: `/images/12.jpg`,
  programme: `/images/MG_8010.jpg`,
  about: `/images/MG_801021213.jpg`,
};

export const vision =
  'To ignite the minds of youth to realize their leadership and managerial capabilities and make contributions to the prosperity of the society and nation at large through the foundation of Indian ethos of management.';

export const mission =
  'To nurture academic excellence, provide industrial exposure, foster strong values, create a sense of civic responsibility, and build global competence.';
