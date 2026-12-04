// Everything the site says about you lives in this file. Edit it and rebuild.
export const profile = {
  name: 'Shreyash Kumar Singh',
  heroWide: ['FULL STACK', 'AI ENGINEER'],
  heroNarrow: ['FULL STACK', 'AI ENGINEER'],
  email: 'shreyashkrsingh@gmail.com',
  phone: '', // set to '' to remove it from the site
  linkedin: 'https://www.linkedin.com/in/shreyashkrsingh/',
  github: 'https://github.com/shreyashkumarsingh',
  resume: './Shreyash_Kumar_Singh_Resume.pdf',
  summary: 'Full Stack Engineer with applied AI/ML expertise, building production-deployed systems using React, Node.js, Flask, and machine learning pipelines. Hands-on experience in real-time data streaming, GNSS signal processing, microservices architecture, secure authentication (JWT), and containerized cloud deployments. Proven ability to deliver end-to-end solutions from binary protocol decoding to modern web dashboards.'
};

export const internships = [
  {
    id: 'isro', short: 'ISRO', choice: 'Satellite signals',
    org: 'Indian Space Research Organisation (ISRO) – ISTRAC',
    role: 'Software Engineering Intern, Navigation Systems Area',
    when: 'May 2026 – June 2026', where: 'Bengaluru, Karnataka',
    meta: 'ISRO ISTRAC, software engineering intern, 2026',
    title: 'Watching satellites through a restless sky',
    blurb: 'A real-time monitor for NavIC signals: binary packets decoded, streamed through Kafka and scored for ionospheric disturbance.',
    stack: ['Kafka', 'S4 and ROTI', 'PostgreSQL', 'NiceGUI'],
    links: [['View certificate', 'https://drive.google.com/file/d/1hKK1rIRttUcwUsfQIWVe_AqJ2SeGHJw6/view?usp=sharing']],
    points: [
      'Designed and developed a Real-Time NavIC Scintillation Monitoring and Visualization System for live GNSS telemetry streams at ISRO Telemetry, Tracking and Command Network (ISTRAC).',
      'Built a binary packet decoding pipeline to parse raw telemetry frames – extracting sync words, packet headers, timestamps, and GNSS observables (PRN, CNo, PSR, ADR, Doppler) from live NavIC data.',
      'Integrated Apache Kafka as the real-time streaming backbone with SSL-authenticated broker connections; consumed live telemetry from operational monitoring station topics with multi-station isolation.',
      'Implemented a Scintillation Processing Engine computing key ionospheric metrics: S4 Index, Sigma-Phi, Sigma-CCD, and ROTI (Rate of TEC Index) using rolling observation buffers and statistical filtering.',
      'Developed an interactive monitoring dashboard in NiceGUI (migrated from PyQt6), enabling browser-based real-time visualization of satellite signal quality and ionospheric disturbance indicators.',
      'Architected PostgreSQL-based storage for scintillation metrics with time-range query support (daily, weekly, monthly) and aggregation strategies for high-volume telemetry retention.'
    ]
  },
  {
    id: 'nic', short: 'NIC', choice: 'Convoy management',
    org: 'National Informatics Centre (NIC)',
    role: 'Web Development Intern',
    when: 'May 2025 – June 2025', where: 'Andaman & Nicobar Islands',
    meta: 'National Informatics Centre, web development intern, 2025',
    title: 'Keeping convoys accounted for',
    blurb: 'A full-stack Convoy Management System for a government operational use case.',
    stack: ['React', 'Node.js', 'Express.js', 'MySQL'],
    links: [['View certificate', 'https://drive.google.com/file/d/1PP9hc2MI5uoXRraW2uZP-yTlaIofhcHV/view?usp=sharing']],
    points: [
      'Developed a full-stack Convoy Management System using React, Node.js, Express.js, and MySQL for a government operational use case.',
      'Designed normalized database schemas and built RESTful APIs with Sequelize ORM for efficient data retrieval and backend integration.',
      'Improved system efficiency through modular architecture, optimized API workflows, and collaborative backend testing.'
    ]
  }
];

export const projects = [
  {
    id: 'focusflow', short: 'FocusFlowAI', choice: 'Productivity insights',
    meta: 'AI productivity platform', title: 'FocusFlowAI',
    blurb: 'Microservices that study behaviour patterns and return real-time productivity insights.',
    stack: ['React', 'Node.js', 'MongoDB', 'Flask', 'Docker'],
    links: [['Live site', 'https://focusflowai-f.onrender.com/'], ['GitHub repo', 'https://github.com/shreyashkumarsingh/focusFlowAI']],
    points: [
      'Built a microservices-based AI productivity platform integrating React (TypeScript), Express.js backend, and Python-based ML services using Docker Compose orchestration.',
      'Implemented JWT-secured authentication with bcrypt password hashing and MongoDB indexing, improving analytics query performance significantly.',
      'Engineered ML pipelines for behavioral pattern analysis and real-time productivity insights, resolving deployment coordination, authentication persistence, and production CORS issues.'
    ]
  },
  {
    id: 'supportdesk', short: 'SupportDesk AI', choice: 'Ticket routing',
    meta: 'AI ticket routing', title: 'SupportDesk AI',
    blurb: 'Tickets arrive as noise and leave sorted. TF-IDF classification with fallback logic and role-based access.',
    stack: ['FastAPI', 'scikit-learn', 'React', 'Supabase'],
    links: [['Live site', 'https://supportdeskai-f.onrender.com/home'], ['GitHub repo', 'https://github.com/shreyashkumarsingh/SupportDeskAI']],
    points: [
      'Developed an AI-powered ticket classification system using TF-IDF vectorization and scikit-learn, achieving automated routing with configurable fallback logic for service continuity.',
      'Designed role-based access workflows for agents and admins; optimized production deployment using lazy model loading and lean dependency management.',
      'Resolved production deployment failures and CORS issues, ensuring stable containerized delivery.'
    ]
  },
  {
    id: 'nexthire', short: 'NextHire AI', choice: 'Resume screening',
    meta: 'AI resume screening', title: 'NextHire AI',
    blurb: 'Parses resumes, extracts keywords, scores job fit and ranks candidates.',
    stack: ['React', 'Flask', 'PostgreSQL', 'Docker'],
    links: [['Live site', 'https://nexthire-2dkf.onrender.com/'], ['GitHub repo', 'https://github.com/shreyashkumarsingh/nextHire']],
    points: [
      'Built and deployed an AI resume screening platform integrating NLP-based resume parsing, keyword extraction, and job-fit scoring for automated candidate ranking.',
      'Implemented JWT authentication, SQLAlchemy ORM database models, and containerized the full stack using Docker and Gunicorn for production-grade deployment.',
      'Resolved routing conflicts, deployment failures, and JWT validation edge cases across the full application lifecycle.'
    ]
  }
];

export const skills = [
  ['Languages', 'Python, JavaScript (ES6+), TypeScript, SQL, C++'],
  ['Frontend', 'React.js, TypeScript, Tailwind CSS, Vite, NiceGUI, PyQt6'],
  ['Backend', 'Node.js, Express.js, FastAPI, Flask, REST APIs'],
  ['Databases', 'MongoDB, PostgreSQL, MySQL, Supabase, MongoDB Atlas'],
  ['AI/ML', 'scikit-learn, TF-IDF, NLP, ML Inference Pipelines, Model Deployment'],
  ['Real-Time & Streaming', 'Apache Kafka, WebSockets, SSL/TLS Configuration'],
  ['DevOps & Cloud', 'Docker, Docker Compose, Gunicorn, Render, Vercel'],
  ['Security', 'JWT Authentication, bcrypt, Role-Based Access Control (RBAC), CORS'],
  ['Tools', 'Git, Postman, Sequelize ORM, SQLAlchemy, Linux/Unix']
];

export const education = [
  ['KIIT University, Bhubaneswar', 'B.Tech in Computer Science & Communication Engineering. CGPA: 8.10/10. Expected July 2027.'],
  ['Vivekananda Kendra Vidyalaya (CBSE), Port Blair', 'Class XII: 80%, May 2023'],
  ['Vivekananda Kendra Vidyalaya (CBSE), Port Blair', 'Class X: 96%, May 2021']
];
