module.exports = {
  email: 'hello@example.com',

  profile: {
    name: 'Ayman Awal',
    headline: 'I build things for the web.',
    introduction: 'A curious developer who enjoys turning ideas into thoughtful digital experiences. This is a space for my projects, experiments, and the things I am learning along the way.',
    about: [
      'Hello! I am Ayman. This is where a short introduction to my background, interests, and the kind of work I enjoy will go.',
      'For now, this is sample biography text. Replace it with the experiences, projects, and people that have shaped the way you think and build.',
      'Outside the editor, there is another story to tell. Add your interests, side projects, and the everyday things that keep you curious.',
    ],
    skills: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'HTML & CSS', 'Git & GitHub'],
    contact: 'A project, an interesting idea, or a friendly hello — there is always room for a good conversation. Replace this with a note about the opportunities and collaborations you are interested in.',
  },

  // Placeholder links: replace with your public profiles.
  socialMedia: [
    { name: 'GitHub', url: 'https://github.com/' },
    { name: 'Linkedin', url: 'https://www.linkedin.com/' },
    { name: 'Codepen', url: 'https://codepen.io/' },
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
