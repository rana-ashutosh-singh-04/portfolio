/**
 * Verified Technical Projects matching exact ATS resume ordering & highlights.
 */
export const PROJECTS = [
  {
    id: 'zerodha-clone',
    name: 'Zerodha Clone',
    subtitle: 'Full-Stack Trading & Portfolio Web Application',
    stack: ['React.js (Vite)', 'Node.js', 'Express.js', 'MongoDB'],
    summary:
      'Engineered a full-stack stock brokerage and portfolio dashboard clone using React.js with Vite for the front end and Node.js, Express.js, and MongoDB for the back end.',
    githubUrl: 'https://github.com/rana-ashutosh-singh-04/zerodha_clone',
    liveUrl: null,
    capabilities: {
      Architecture: {
        title: 'Brokerage Dashboard & Order Engine',
        bullets: [
          'Built interactive modules for market watch lists, holdings, and positions.',
          'Implemented simulated buy/sell order execution with responsive UI components.',
          'Separated Vite + React trading domain widgets cleanly from Express services.'
        ]
      },
      'Auth & Data': {
        title: 'Secure Auth & MongoDB Schemas',
        bullets: [
          'Designed RESTful APIs and MongoDB schemas for user accounts and order history.',
          'Managed authenticated portfolio state across holdings and executed trades.',
          'Validated order payload contracts cleanly across API endpoints.'
        ]
      },
      Deployment: {
        title: 'Production-Ready MERN Split',
        bullets: [
          'Decoupled Vite frontend and Express API backend for cloud deployment.',
          'Environment-driven MongoDB connection and clean CORS configuration.',
          'API workflows verified end-to-end with Postman collections.'
        ]
      }
    }
  },
  {
    id: 'wanderlust',
    name: 'WanderLust',
    subtitle: 'Full-Stack Travel Listing Web Application',
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    summary:
      'Built a full-stack travel listing and experience platform using the MERN stack with modular, reusable UI components and responsive desktop/mobile layouts.',
    githubUrl: 'https://github.com/rana-ashutosh-singh-04/WanderLust',
    liveUrl: 'https://WanderLust.vercel.app/',
    capabilities: {
      Architecture: {
        title: 'Modular Travel Discovery & Trip Planning',
        bullets: [
          'Constructed modular, reusable UI components across stay and destination views.',
          'Implemented destination browsing, trip planning, and user review flows.',
          'Delivered a responsive, user-friendly interface across desktop and mobile.'
        ]
      },
      'Auth & Data': {
        title: 'Authentication & Full CRUD REST APIs',
        bullets: [
          'Implemented user authentication protecting listing ownership and reviews.',
          'Backed full CRUD property and review features with RESTful Express APIs.',
          'Structured MongoDB models for stays, trip details, and user feedback.'
        ]
      },
      Deployment: {
        title: 'Live Cloud Deployment on Vercel',
        bullets: [
          'Accessible live at WanderLust.vercel.app for immediate testing.',
          'Maintained clean version history under rana-ashutosh-singh-04.',
          'Optimized responsive grids and initial page bundle performance.'
        ]
      }
    }
  },
  {
    id: 'finova',
    name: 'Finova',
    subtitle: 'Finance Management Web Application',
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    summary:
      'Developed a full-stack financial technology and personal finance management web application using the MERN stack with Vercel-optimized production workflows.',
    githubUrl: 'https://github.com/rana-ashutosh-singh-04/Finova',
    liveUrl: 'https://cloud-income.vercel.app',
    capabilities: {
      Architecture: {
        title: 'Interactive Personal Finance Dashboard',
        bullets: [
          'Built an interactive, responsive financial dashboard for income tracking.',
          'Structured modular back-end services for scalable production workflows.',
          'Delivered clear cashflow visibility across desktop and mobile viewports.'
        ]
      },
      'Auth & Data': {
        title: 'Secure Auth & Modular REST Services',
        bullets: [
          'Implemented secure authentication isolating personal finance records.',
          'Designed modular REST APIs for clean CRUD income and expense tracking.',
          'Verified API contracts using Postman during integration testing.'
        ]
      },
      Deployment: {
        title: 'Vercel-Optimized Production App',
        bullets: [
          'Deployed live at cloud-income.vercel.app with fast edge delivery.',
          'Optimized front-end performance specifically for Vercel deployment.',
          'Backed by structured Node.js + MongoDB persistence.'
        ]
      }
    }
  }
];
