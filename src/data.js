// ============================================================
//  EDIT EVERYTHING HERE — this is the only file you need to touch.
// ============================================================

export const profile = {
  firstName: 'Harsha Pavan',
  lastName: 'Ganugula',
  role: 'Software Engineer',
  years: '3+ yrs',
  location: 'Denton, TX',
  email: 'harshaganugula17@gmail.com',
  phone: '9408433049',
  phoneDisplay: '(940) 843-3049',

  github: 'https://github.com/harshapavan412',
  linkedin:'https://www.linkedin.com/in/harsha-ganugula/?skipRedirect=true',

  // rotating words in the hero
  typewriter: [
    'scalable full-stack systems',
    'responsive React UIs',
    'resilient Node & Java APIs',
    'cloud-native deployments',
  ],

  lede:
    'Full-stack engineer crafting responsive React interfaces, resilient Node & Java APIs, and cloud-native deployments on AWS & Azure — turning slow, manual workflows into fast, measurable wins.',

  about: [
    "I'm a software engineer with 3+ years of experience designing and shipping scalable full-stack applications across the React, Node.js, Express, and Java ecosystems.",
    'My work spans responsive UIs, RESTful API design, and database optimization with MongoDB and SQL — backed by authentication, performance tuning, and cloud deployments on AWS and Azure.',
    'I care about clean, maintainable systems and measurable outcomes: faster workflows, lower latency, higher test coverage, and reliable releases through solid CI/CD.',
  ],

  status: 'Open to work',
}

export const stats = [
  { num: 3, suffix: '+', label: 'Years building' },
  { num: 30, suffix: '%', label: 'Less manual effort' },
  { num: 25, suffix: '%', label: 'Fewer prod bugs' },
  { num: 20, suffix: '%', label: 'Faster queries' },
]

export const skills = [
  {
    title: 'Frontend',
    items: ['React.js', 'TypeScript', 'JavaScript ES6+', 'Redux Toolkit', 'React Hooks', 'React Router', 'HTML5', 'CSS3'],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express.js', 'REST APIs', 'JWT Auth', 'Java · Spring Boot', 'Python · Django', 'C#', '.NET'],
  },
  { title: 'Databases', items: ['MongoDB', 'Mongoose', 'MySQL', 'PostgreSQL'] },
  {
    title: 'Cloud & DevOps',
    items: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Linux', 'GitHub Actions', 'Jenkins'],
  },
  { title: 'Testing', items: ['Jest', 'React Testing Library', 'JUnit', 'Mockito'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'Postman', 'Vercel', 'Netlify', 'VS Code'] },
]

// ============================================================
//  Projects — auto-filled from your GitHub repos.
//  Add more objects here anytime; live/repo can be '' to hide a link.
// ============================================================
export const projects = [
  {
    name: 'MERN Expense Tracker',
    blurb:
      'A full-stack expense tracker where users record, categorize, and review their spending. Built on the MERN stack with a React client and Express/MongoDB API, and fully containerized with Docker plus a CI/CD workflow for clean, repeatable deploys.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Docker', 'GitHub Actions'],
    live: 'https://mern-expense-tracker-rh5z.vercel.app',
    repo: 'https://github.com/harshapavan412/mern-expense-tracker',
    accent: '#cdff4a',
  },
  {
    name: 'SaaS Analytics Dashboard',
    blurb:
      'A responsive analytics dashboard for visualizing SaaS metrics at a glance. A fast, modern single-page app built with React and Vite, focused on clean data presentation and a snappy, component-driven UI.',
    tech: ['React', 'Vite', 'JavaScript', 'CSS3'],
    live: 'https://saas-analytics-dashboard-nine.vercel.app',
    repo: 'https://github.com/harshapavan412/saas-analytics-dashboard',
    accent: '#ff6a3d',
  },
]

export const experience = [
  {
    role: 'Software Engineer',
    company: 'Peru Technologies Inc · Remote',
    date: 'Jan 2024 — Present',
    bullets: [
      { text: 'Developed scalable dashboards in React, TypeScript & JavaScript, cutting manual effort by', metric: '~25–30%', tail: 'for faster task execution.' },
      { text: 'Built reusable components with React Hooks & Redux Toolkit, reducing feature development time by', metric: '~20%', tail: '.' },
      { text: 'Integrated the frontend with Node.js & Express REST APIs, lowering API latency by', metric: '~15–20%', tail: 'with smoother real-time updates.' },
      { text: 'Secured RESTful APIs using JWT authentication and role-based access control across multiple user roles.', metric: '', tail: '' },
      { text: 'Optimized database operations across MongoDB (Mongoose) and SQL, improving query performance by', metric: '~20%', tail: '.' },
      { text: 'Improved performance with asynchronous patterns and optimized API handling for faster, more responsive features.', metric: '', tail: '' },
      { text: 'Architected backend workflows using microservices and event-driven architecture for higher scalability.', metric: '', tail: '' },
      { text: 'Implemented automated testing with Jest, RTL & JUnit, reducing production bugs by', metric: '~25%', tail: '.' },
      { text: 'Deployed & monitored applications on AWS and Azure with enhanced logging and observability.', metric: '', tail: '' },
      { text: 'Streamlined CI/CD with Git, Postman, GitHub Actions & Jenkins for automated, reliable releases.', metric: '', tail: '' },
      { text: 'Collaborated cross-functionally in Agile teams, shipping production-ready features within sprint timelines.', metric: '', tail: '' },
    ],
  },
]

export const education = [
  {
    degree: 'M.S. — Information Systems & Technologies',
    school: 'University of North Texas · Denton, TX',
    date: 'Graduated May 2024',
  },
]
