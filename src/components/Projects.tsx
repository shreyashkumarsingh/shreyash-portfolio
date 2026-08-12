import { ExternalLink, Github, Bot, Zap, Briefcase, Database } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "FocusFlowAI",
      subtitle: "Microservices AI Productivity & Burnout Prediction Platform",
      year: "2025",
      description: "Built a microservices-based AI productivity platform integrating React (TypeScript), Express.js backend, and Python-based ML services using Docker Compose orchestration.",
      highlights: [
        "Implemented JWT-secured authentication with bcrypt password hashing and MongoDB indexing, improving analytics query performance significantly.",
        "Engineered ML pipelines for behavioral pattern analysis and real-time productivity insights.",
        "Resolved deployment coordination, authentication persistence, and production CORS issues across containerized services."
      ],
      technologies: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "Python", "Flask", "Docker Compose", "JWT", "bcrypt"],
      icon: <Zap className="text-purple-600 dark:text-purple-400" size={24} />,
      badgeColor: "border-purple-300 dark:border-purple-500/40 text-purple-800 dark:text-purple-300 bg-purple-100 dark:bg-purple-950/40",
      codeUrl: "https://github.com/shreyashkumarsingh/focusFlowAI",
      demoUrl: "https://focusflowai-f.onrender.com/"
    },
    {
      title: "SupportDesk AI",
      subtitle: "AI Ticket Classification & Governance System",
      year: "2025",
      description: "Developed an AI-powered ticket classification system using TF-IDF vectorization and scikit-learn, achieving automated routing with configurable fallback logic for service continuity.",
      highlights: [
        "Designed role-based access workflows (RBAC) for agents and admins with audit logging.",
        "Optimized production deployment using lazy model loading and lean dependency management.",
        "Resolved production deployment failures and CORS issues, ensuring stable containerized delivery via FastAPI & Supabase."
      ],
      technologies: ["FastAPI", "scikit-learn", "TF-IDF", "React", "TypeScript", "Supabase", "RBAC", "Docker"],
      icon: <Bot className="text-blue-600 dark:text-cyan-400" size={24} />,
      badgeColor: "border-cyan-300 dark:border-cyan-500/40 text-cyan-800 dark:text-cyan-300 bg-cyan-100 dark:bg-cyan-950/40",
      codeUrl: "https://github.com/shreyashkumarsingh/SupportDeskAI",
      demoUrl: "https://supportdeskai-f.onrender.com"
    },
    {
      title: "NextHire AI",
      subtitle: "AI Resume Screening & Candidate Matching Platform",
      year: "2025",
      description: "Built and deployed an AI resume screening platform integrating NLP-based resume parsing, keyword extraction, and job-fit scoring for automated candidate ranking.",
      highlights: [
        "Implemented JWT authentication, SQLAlchemy ORM database models, and PostgreSQL persistence.",
        "Containerized full stack using Docker and Gunicorn for production-grade deployment on Render.",
        "Resolved routing conflicts, deployment failures, and JWT validation edge cases across full application lifecycle."
      ],
      technologies: ["React", "Flask", "PostgreSQL", "SQLAlchemy", "NLP", "Docker", "Gunicorn", "JWT"],
      icon: <Briefcase className="text-emerald-600 dark:text-emerald-400" size={24} />,
      badgeColor: "border-emerald-300 dark:border-emerald-500/40 text-emerald-800 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950/40",
      codeUrl: "https://github.com/shreyashkumarsingh/nextHire",
      demoUrl: "https://nexthire-2dkf.onrender.com/"
    },
    {
      title: "Convoy Management System",
      subtitle: "Government Operational Checkpost System (NIC)",
      year: "2025",
      description: "Developed a full-stack Convoy Management System using React, Node.js, Express.js, and MySQL for a government operational use case during NIC internship.",
      highlights: [
        "Designed normalized database schemas and built RESTful APIs with Sequelize ORM for efficient data retrieval.",
        "Improved system efficiency through modular architecture, optimized API workflows, and collaborative backend testing."
      ],
      technologies: ["React", "Node.js", "Express.js", "MySQL", "Sequelize ORM", "REST APIs"],
      icon: <Database className="text-blue-600 dark:text-blue-400" size={24} />,
      badgeColor: "border-blue-300 dark:border-blue-500/40 text-blue-800 dark:text-blue-300 bg-blue-100 dark:bg-blue-950/40",
      codeUrl: "https://github.com/shreyashkumarsingh",
    }
  ];

  return (
    <section id="projects" className="py-24 px-6 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 relative transition-colors duration-300">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            🚀 Production Projects & Systems
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-cyan-500 dark:to-purple-500 mx-auto rounded-full"></div>
          <p className="text-slate-600 dark:text-slate-400 mt-4 max-w-2xl mx-auto text-sm sm:text-base">
            End-to-end production systems engineered across applied AI/ML classification, microservices, containerization, and REST architecture.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 shadow-lg dark:shadow-2xl backdrop-blur-xl flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                      {project.icon}
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${project.badgeColor}`}>
                      {project.year}
                    </span>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors mb-1">
                  {project.title}
                </h3>
                
                <p className="text-xs font-medium text-blue-600 dark:text-cyan-300/80 mb-4">
                  {project.subtitle}
                </p>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Highlights List */}
                <div className="mb-6 space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Engineering Accomplishments</h4>
                  <ul className="space-y-2">
                    {project.highlights.map((feat, fIdx) => (
                      <li key={fIdx} className="text-xs text-slate-600 dark:text-slate-300 flex items-start gap-2.5">
                        <span className="text-blue-600 dark:text-cyan-400 font-bold mt-0.5">•</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-xs font-medium shadow-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4 border-t border-slate-200 dark:border-slate-850">
                {project.codeUrl && (
                  <a
                    href={project.codeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-blue-600 dark:text-cyan-400 hover:text-blue-700 dark:hover:text-cyan-300 font-semibold text-xs transition-colors"
                  >
                    <Github size={16} />
                    <span>View Repository</span>
                  </a>
                )}
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-semibold text-xs transition-colors"
                  >
                    <ExternalLink size={16} />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
