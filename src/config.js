module.exports = {
  email: 'ayman.s.awal10@gmail.com',

  profile: {
    name: 'Ayman Awal',
    headline: 'I build software that solves real-world problems.',
    introduction:
      'I\'m a software engineer currently pursuing my Master\'s in Computer Science at the University of Texas at Dallas. My experience spans backend engineering, AI-powered automation, real-time communication systems, and full-stack development. I\'m interested in building reliable software, understanding how complex systems work, and turning ideas into meaningful products.',
    description:
      'Software engineer and Computer Science master\'s student at UT Dallas, building backend systems, AI automation, and reliable full-stack applications.',
    about: [
      'I\'m Ayman, a software engineer with a background in computer science and a growing interest in building reliable, scalable software. I earned my Bachelor\'s in Computer Science from Penn State University in 2023 and am currently pursuing my Master\'s in Computer Science at the University of Texas at Dallas.',
      'My professional experience has involved building AI-powered voice automation, integrating telephony and CRM platforms, developing payment systems, and creating full-stack applications. I\'m particularly interested in backend engineering, system design, cloud infrastructure, and the engineering behind production software.',
      'Outside of software engineering, I enjoy working out, cars, and traveling. I\'m passionate about continuous self-improvement and aspire to build products that solve meaningful problems.',
    ],
    skills: [
      'Python',
      'Java',
      'JavaScript & TypeScript',
      'Spring Boot',
      'React & Next.js',
      'Node.js & Express.js',
      'PostgreSQL & MySQL',
      'Flask',
      'PHP',
      'Docker',
      'AWS',
      'GitHub Actions',
    ],
    contact: [
      'I\'m currently pursuing my Master\'s in Computer Science and exploring full-time software engineering opportunities following my graduation in May 2027.',
      'I\'m always interested in connecting with fellow engineers, discussing interesting technical problems, and exploring opportunities to build meaningful products.',
      'Whether you have an opportunity, an idea, or just want to say hello, feel free to reach out.',
    ],
  },

  socialMedia: [
    { name: 'GitHub', url: 'https://github.com/ayman-awal' },
    { name: 'Linkedin', url: 'https://www.linkedin.com/in/aymanawal/' },
    { name: 'Email', url: 'mailto:ayman.s.awal10@gmail.com' },
  ],

  navLinks: [
    {
      name: 'About',
      url: '/#about',
    },
    {
      name: 'Experience',
      url: '/#jobs',
    },
    {
      name: 'Work',
      url: '/#projects',
    },
    {
      name: 'Contact',
      url: '/#contact',
    },
  ],

  colors: {
    green: '#64ffda',
    navy: '#0a192f',
    darkNavy: '#020c1b',
  },

  srConfig: (delay = 200, viewFactor = 0.25) => ({
    origin: 'bottom',
    distance: '20px',
    duration: 500,
    delay,
    rotate: { x: 0, y: 0, z: 0 },
    opacity: 0,
    scale: 1,
    easing: 'cubic-bezier(0.645, 0.045, 0.355, 1)',
    mobile: true,
    reset: false,
    useDelay: 'always',
    viewFactor,
    viewOffset: { top: 0, right: 0, bottom: 0, left: 0 },
  }),
};
