/**
 * ═══════════════════════════════════════════════════════════════════
 *  EDIT THIS FILE + drop files in `public/uploads/` to personalize.
 *  See CUSTOMIZE.md for a full walkthrough.
 * ═══════════════════════════════════════════════════════════════════
 */

import aboutPhoto from '~/assets/media/who.jpg'

/** About: app/assets/media/who.jpg. Hero/projects/certs: public/uploads/… (run `npm run optimize:media` after replacing photos). */
export const site = {
  handle: 'kyle',
  name: 'Kyle',
  title: 'Full-Stack Developer',
  tagline:
    'Full-stack developer at Baguio LGU. I build with Nuxt, Laravel, and Node, test what I ship, and design in Figma.',
  metaDescription:
    'Kyle — full-stack developer in training, Baguio Philippines. JavaScript, Java, Laravel, Nuxt, React, PostgreSQL, QA, and UI/UX.',
  githubBio: {
    headline: 'Eager to become a Full Stack Developer',
    learningIntro: "I'm currently learning",
    learning: [
      'JavaScript',
      'Java',
      'Vue',
      'Nuxt',
      'HTML/CSS',
      'TypeScript',
      'Photoshop',
      'Adobe Premiere Pro',
      'MySQL',
      'Basic Web Vulnerabilities',
      'Assembly (Machine Language)',

    ],
  },
  email: 'kydev1323@gmail.com',
  github: 'https://github.com/Kyn0uX',
  linkedin: 'https://www.linkedin.com/in/kylejoshuanoelalvaro/',
  location: 'Baguio City, Philippines',
  /** IANA timezone — Philippines uses Asia/Manila (PHT, UTC+8, no daylight saving). */
  timeZone: 'Asia/Manila',
  availability: 'OPEN FOR WORK OR COLLABORATIONS',
  /** Badge image → certificate image (public/uploads/Badges & Certificates). */
  badges: [
    {
      id: 'badge-ai-101-dap',
      title: 'AI 101 — Foundations of AI',
      badge: '/uploads/Badges/AI 101 Foundations of Artificial Intelligence by DAP.png',
      certificate:
        '/uploads/Certificates/AI 101 Foundation of Artificial Intelligence by Development Academy of the Philippines.png',
    },
    {
      id: 'badge-js-essentials-1',
      title: 'JavaScript Essentials 1',
      badge: '/uploads/Badges/JavaScript Essential 1.png',
      certificate: '/uploads/Certificates/JavaScript Essentials 1.png',
    },
    {
      id: 'badge-intro-cyber',
      title: 'Introduction to Cybersecurity',
      badge: '/uploads/Badges/Introduction to Cybersecurity.png',
      certificate: '/uploads/Certificates/Course completion Introduction to Cybersecurity by CISCO.png',
    },
    {
      id: 'badge-endpoint',
      title: 'Endpoint Security',
      badge: '/uploads/Badges/Endpoint.png',
      certificate: '/uploads/Certificates/Course Completion Endpoint Security by CISCO.png',
    },
  ],
  heroStack: ['JavaScript', 'Nuxt', 'Laravel', 'Tailwind CSS', 'Node.js', 'React', 'PostgreSQL'],
  /** Keeps same groups + items as skillGroups + skills (Tech stack section) */
  devStats: [
    'Programming Languages — JavaScript, Java, Assembly, HTML, CSS',
    'Frameworks & Libraries — Nuxt, Vue.js, React, Laravel (Blade), Bootstrap, Tailwind CSS',
    'Databases — MySQL, PostgreSQL',
    'Development Tools — Git, GitHub, Visual Studio Code, Node.js',
    'Design & Multimedia — Figma, Photoshop, Lightroom, Premiere Pro, After Effects',
    'Development Practices — Quality Assurance (QA), Debugging, Web Security, Web Vulnerability Assessment, PHP, Python, C++, C#',
  ],
  contact: {
    intro:
      'Open for work or collaborations. Email is the fastest way to reach me.',
    image: '/uploads/Contact.png',
    imageAlt: 'Kyle at a dual-monitor development workspace',
    imageCaption: 'Building, debugging, and shipping from the desk',
  },

  media: {
    profile: '/uploads/profile-hero.webp',
    profileAlt: 'Kyle — full-stack developer',
    /** Crop focus — e.g. `center 15%` (higher face), `center top`, `center 35%` */
    profilePosition: 'center 18%',
    /** Replace app/assets/media/who.jpg (854×481 native — do not upscale in layout) */
    about: aboutPhoto,
    aboutAlt:
      'Kyle collaborating and mentoring college students at ACATECH Aviation College',
    aboutCaption:
      'Collaborating, brainstorming, and mentoring with college students',
    aboutCaptionOrg: 'ACATECH Aviation College',
  },

  nav: [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'certificates', label: 'Certs' },
    { id: 'stack', label: 'Timeline' },
    { id: 'contact', label: 'Contact' },
  ],

  roles: [
    'Aspiring Full-Stack Developer',
    'QA & Testing',
    'UI/UX & Creative Tools',
    'Clean Code',
  ],

  about: [
    "I'm Kyle, a full-stack developer based in Baguio. I work as an Information System Analyst 1 at the Baguio LGU, where I build and maintain web systems that the office uses every day.",
    'Most of my work is in JavaScript, using Vue.js, Nuxt, React, and Tailwind CSS on the front end, with Laravel and PostgreSQL behind it. I test endpoints with Postman and Insomnia, and I spend a good amount of time on QA and debugging so what I ship actually holds up.',
    "I'm still growing in web security and vulnerability assessment, and I work with MySQL, PHP, Python, C++, and C# when a project needs them. Outside of code, I mentor students, work with fellow developers, and take part in tech communities. I also use Figma, Photoshop, and Premiere Pro for the design side of my projects.",
  ],

  skillGroups: [
    {
      key: 'languages',
      sectionTag: '// lang /',
      label: 'Programming Languages',
      description:
        'Languages for application logic and programs, including HTML and CSS for structuring and styling web pages.',
    },
    {
      key: 'frameworks',
      sectionTag: '// fw /',
      label: 'Frameworks & Libraries',
      description: 'Frameworks and libraries used for web development.',
    },
    {
      key: 'databases',
      sectionTag: '// data /',
      label: 'Databases',
      description: 'Relational databases for storing and querying application data.',
    },
    {
      key: 'devTools',
      sectionTag: '// tools /',
      label: 'Development Tools',
      description: 'Tooling for version control, editing, and running JavaScript outside the browser.',
    },
    {
      key: 'designMultimedia',
      sectionTag: '// design /',
      label: 'Design & Multimedia',
      description: 'UI/UX design and creative tools for visuals, photo, and video.',
    },
    {
      key: 'devPractices',
      sectionTag: '// practices /',
      label: 'Development Practices',
      description:
        'Quality assurance, security, debugging, and supplementary languages used in projects.',
    },
  ],

  skills: {
    languages: ['JavaScript', 'Java', 'Assembly', 'HTML', 'CSS'],
    frameworks: [
      'Nuxt',
      'Vue.js',
      'React',
      'Laravel (Blade)',
      'Bootstrap',
      'Tailwind CSS',
    ],
    databases: ['MySQL', 'PostgreSQL'],
    devTools: ['Git', 'GitHub', 'Visual Studio Code', 'Node.js'],
    designMultimedia: ['Figma', 'Photoshop', 'Lightroom', 'Premiere Pro', 'After Effects'],
    devPractices: [
      'Quality Assurance (QA)',
      'Debugging',
      'Web Security',
      'Web Vulnerability Assessment',
      'PHP',
      'Python',
      'C++',
      'C#',
    ],
  },

  projects: [
    {
      id: 'ecoswims',
      name: 'EcoSwims',
      tag: 'full-stack',
      year: '2026',
      summary:
        "EcoSwims Web System — aggregated solid-waste intake, collection volumes, and sorted-material movement for monitoring and analysis.",
      stack: ['Nuxt', 'Vue', 'Node.js', 'JavaScript', 'Tailwind CSS', 'Laravel'],
      image: '/uploads/Projects/Ecoswims.webp',
    },
    {
      id: 'portfolio',
      name: 'Developer Portfolio',
      tag: 'Open source',
      year: '2026',
      summary:
        'This site — Nuxt 3, Vue 3, Tailwind, smooth scroll, credential gallery, and static deploy to GitHub Pages.',
      stack: ['Nuxt', 'Vue', 'Tailwind CSS', 'TDesign'],
      image: '/uploads/Projects/portfolio.webp',
    },
    {
      id: 'tictactoe',
      name: 'Tic Tac Toe',
      tag: 'Basic web game',
      year: '2025',
      summary:
        "Tic Tac Toe game built with modern web technologies.",
      stack: ['CSS','JavaScript', 'HTML'],
      image: '/uploads/Projects/tictactoe.webp',
      button: {
        label: 'Play',
        url: 'https://kyn0ux.github.io/Titactoe-Game/',
      },
    },
  ],

  /** Section order and labels for grouped credentials. */
  certificateGroups: [
    { id: 'dict', title: 'DICT' },
    { id: 'cisco', title: 'Cisco' },
    { id: 'others', title: 'Others' },
  ],

  /** Paths match public/uploads/Certificates/. `issuedOn` sorts newest → oldest in the Certs section. */
  certificates: [
    {
      id: 'cert-16',
      order: 1,
      group: 'others',
      title: 'Creating a Learning Culture',
      issuer: 'Personnel Officers Association of the Philippines (POAP)',
      issued: '2026',
      issuedOn: '2026-11-13',
      description:
        'Certificate of participation — 32 training hours on creating a learning culture (Maharajah Hotel, Clark, Pampanga).',
      image: '/uploads/Certificates/POAP Cert.jpg',
    },
    {
      id: 'cert-17',
      order: 2,
      group: 'others',
      title: 'AI 101 — Foundations of Artificial Intelligence',
      issuer: 'Development Academy of the Philippines',
      issued: '2026',
      issuedOn: '2026-07-15',
      description:
        'Certificate of completion — 8 hours, Center for Strategic Futures (Certificate No. OW81319).',
      image:
        '/uploads/Certificates/AI 101 Foundation of Artificial Intelligence by Development Academy of the Philippines.png',
    },
    {
      id: 'cert-12',
      order: 3,
      group: 'cisco',
      title: 'JavaScript Essentials 1',
      issuer: 'Cisco',
      issued: '2025',
      issuedOn: '2025-12-02',
      description: 'JavaScript essentials 1 track with Cisco.',
      image: '/uploads/Certificates/JavaScript Essentials 1.png',
    },
    {
      id: 'cert-13',
      order: 4,
      group: 'dict',
      title: 'IoT & Smart Solutions For PH Communities',
      issuer: 'DICT CAR · Cisco',
      issued: '2025',
      issuedOn: '2025-11-14',
      description: 'IoT and smart solutions for Philippine communities.',
      image:
        '/uploads/Certificates/Iot & Smart Solutions for Ph Communities by ICT Literacy and Competency Development Bureaus Digital Workforce Program by DICT CAR.png',
    },
    {
      id: 'cert-10',
      order: 5,
      group: 'cisco',
      title: 'Endpoint Security',
      issuer: 'Cisco',
      issued: '2025',
      issuedOn: '2025-11-03',
      description: 'Cisco — endpoint security course completion.',
      image: '/uploads/Certificates/Course Completion Endpoint Security by CISCO.png',
    },
    {
      id: 'cert-11',
      order: 6,
      group: 'dict',
      title: 'Endpoint Security',
      issuer: 'DICT-ITU DTC Initiative · Cisco',
      issued: '2025',
      issuedOn: '2025-11-03',
      description: 'DICT–ITU DTC endpoint security track with Cisco.',
      image:
        '/uploads/Certificates/Endpoint Security course offered by DICT-ITU DTC Initiative by CISCO.png',
    },
    {
      id: 'cert-9',
      order: 7,
      group: 'cisco',
      title: 'Introduction to Cybersecurity',
      issuer: 'Cisco',
      issued: '2025',
      issuedOn: '2025-10-22',
      description: 'Cisco Networking Academy — introduction to cybersecurity.',
      image: '/uploads/Certificates/Course completion Introduction to Cybersecurity by CISCO.png',
    },
    {
      id: 'cert-6',
      order: 8,
      group: 'dict',
      title: 'Introduction to Cybersecurity',
      issuer: 'DICT-ITU DTC Initiative · Cisco',
      issued: '2025',
      issuedOn: '2025-10-22',
      description: 'DICT–ITU DTC cybersecurity foundations with Cisco.',
      image:
        '/uploads/Certificates/Introduction to Cybersecurity course offered by DICT-ITU DTC Initiative by CISCO.png',
    },
    {
      id: 'cert-14',
      order: 9,
      group: 'others',
      title: 'DevFest Baguio 2025 — Participation',
      issuer: 'Google Developer Group Baguio',
      issued: '2025',
      issuedOn: '2025-10-18',
      description:
        'Certificate of participation — DevFest Baguio 2025, Baguio Convention and Cultural Center.',
      image: '/uploads/Certificates/DevFest baguio 2025 by Google Developers Group Baguio.png',
    },
    {
      id: 'cert-15',
      order: 10,
      group: 'others',
      title: 'DevFest Baguio 2025 — Volunteer Staff',
      issuer: 'Google Developer Group Baguio',
      issued: '2025',
      issuedOn: '2025-10-18',
      description:
        'Certificate of appreciation for volunteer staff service during DevFest Baguio 2025.',
      image:
        '/uploads/Certificates/Volunteer Staff During DevFest by Google Developers Group Baguio.png',
    },
    {
      id: 'cert-4',
      order: 11,
      group: 'dict',
      title: 'Info Session on AI-Powered Future',
      issuer: 'DICT Region 5',
      issued: '2025',
      issuedOn: '2025-09-06',
      description: 'AI-powered future and prompt engineering info session.',
      image: '/uploads/Certificates/Info Session on AI powered Future by DICT Region 5.png',
    },
    {
      id: 'cert-3',
      order: 12,
      group: 'dict',
      title: 'A.I-Deas',
      issuer: 'DICT',
      issued: '2025',
      issuedOn: '2025-08-28',
      description: 'DICT A.I-Deas innovation program.',
      image: '/uploads/Certificates/A.I-Deas by DICT.png',
    },
    {
      id: 'cert-2',
      order: 13,
      group: 'dict',
      title: 'Lakbay Likha Digital Creative Roadshow',
      issuer: 'DICT',
      issued: '2025',
      issuedOn: '2025-08-26',
      description: 'DICT Lakbay Likha digital creative roadshow.',
      image: '/uploads/Certificates/Lakbay Likha Digital Creative Roadshow By DICT.png',
    },
    {
      id: 'cert-5',
      order: 14,
      group: 'others',
      title: 'Hour of Code',
      issuer: 'AI Ready ASEAN Programme',
      issued: '2025',
      issuedOn: '2025-08-25',
      description: 'AI Ready ASEAN Hour of Code.',
      image: '/uploads/Certificates/Hour of Code by AI Ready ASEAN Programme.png',
    },
    {
      id: 'cert-8',
      order: 15,
      group: 'others',
      title: 'Certificate of Completion — Internship',
      issuer: 'UC InTTO',
      issued: '2025',
      issuedOn: '2025-08-04',
      description: 'UC InTTO internship — creative and innovation office.',
      image: '/uploads/Certificates/Certificate of Completion Internship by UC-InTTO.png',
    },
    {
      id: 'cert-1',
      order: 16,
      group: 'others',
      title: 'Entrepreneurship and Start-up Thinking',
      issuer: 'Samvinna',
      issued: '2025',
      issuedOn: '2025-05-24',
      description: 'Startup thinking and entrepreneurship fundamentals.',
      image: '/uploads/Certificates/Enterpreneurship and Start-up Thinking by Samvinna.png',
    },
    {
      id: 'cert-7',
      order: 17,
      group: 'others',
      title: 'Basic Office Productivity Skills',
      issuer: 'University of the Cordilleras',
      issued: '2025',
      issuedOn: '2025-02-24',
      description: 'Office productivity and digital tools — University of the Cordilleras.',
      image: '/uploads/Certificates/Basic Office Productivity Skills by University of the Cordilleras.png',
    },
  ],

  stackLog: [
    {
      time: '2025 - Present',
      event:
        'Information System Analyst 1 (Web Developer) at Baguio City LGU — full-stack delivery, UI/UX, QA on releases, and maintenance of web systems for daily operations. | Turning stakeholder requirements into interfaces, APIs, and docs the team can own. | Fixing bugs, shipping enhancements, and validating flows before go-live.',
    },
    {
      time: '2025',
      event:
        'Mentored University of the Cordilleras undergraduates on capstone, thesis, and competition builds in IT and software. | Collaborated and brainstormed with teams on architecture, UI/UX, testing, and demos. | Code reviews, QA checks, and unblock sessions so groups could ship defendable projects.',
    },
    {
      time: '2025',
      event:
        'Frontend and UI/UX for ArtistHub Baguio | Wrote technical and functional documentation and the project manuscript end-to-end.',
    },
    {
      time: '2025',
      event:
        'Intern and creative team member at UC InTTO — AVP, posters, and event creative assets. | Event facilitator and working committee on multiple university programs.',
    },
    {
      time: '2025',
      event:
        'Volunteer staff — GDG DevFest 2025 Baguio. | Working committee — GDG Extended I/O at University of Baguio; highlight video for Google I/O Extended. | Volunteer — TARAKI Insight Roundtable (ION Hotel Baguio); event highlight video.',
    },
  ],
}
