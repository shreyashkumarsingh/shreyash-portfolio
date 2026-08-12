import { ExternalLink, Github, Bot, Zap, Briefcase, Database } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "SupportDeskAI",
      subtitle: "AI Support Ticket Classification & Governance System",
      year: "2025",
      description: "Engineered a full-stack AI-driven support desk platform that classifies incoming service tickets, provides ML confidence scoring, and supports human-in-the-loop review workflows. Features audit logging, CSV batch ticket processing, and role-based access control.",
      features: [
        "Automated ML classification into Incidents, Requests, and Problems",
        "Human-in-the-Loop review & feedback loop for continuous accuracy tuning",
        "Role-Based Access Control (Admin, Agent, Viewer) with Supabase Auth",
        "Bulk CSV batch ticket upload & real-time analytics dashboard"
      ],
      technologies: ["Python", "FastAPI", "React", "TypeScript", "Scikit-Learn", "Supabase", "Tailwind CSS"],
      icon: <Bot className="text-cyan-400" size={24} />,
      badgeColor: "border-cyan-500/40 text-cyan-300 bg-cyan-950/40",
      codeUrl: "https://github.com/shreyashkumarsingh/SupportDeskAI",
      demoUrl: "https://supportdeskai-f.onrender.com"
    },
    {
      title: "focusFlowAI",
      subtitle: "AI Productivity & Burnout Prediction Platform",
      year: "2025",
      description: "Built a microservices-based AI productivity ecosystem combining task management, Pomodoro focus tracking, and supervised machine learning for burnout risk analysis and task duration prediction based on user work intensity patterns.",
      features: [
        "Supervised ML model for burnout risk scoring & duration forecasting",
        "Pomodoro timer integration with real-time productivity analytics",
        "Microservices architecture: React UI, Node/Express API, Python ML service",
        "Strategic MongoDB indexing reducing query latency by 80%"
      ],
      technologies: ["React", "TypeScript", "Node.js", "Express", "Python", "Flask", "MongoDB", "Docker"],
      icon: <Zap className="text-purple-400" size={24} />,
      badgeColor: "border-purple-500/40 text-purple-300 bg-purple-950/40",
      codeUrl: "https://github.com/shreyashkumarsingh/focusFlowAI",
      demoUrl: "https://focusflowai-f.onrender.com/"
    },
    {
      title: "nextHire",
      subtitle: "AI Resume Screening & Candidate Matching Platform",
      year: "2025",
      description: "Developed an AI-powered resume screening platform that automates candidate resume parsing (PDF/DOCX/TXT), skill extraction, and job requirement matching. Features interactive dashboards, Recharts analytics, and candidate ranking.",
      features: [
        "Drag & Drop resume parsing with automatic skill extraction",
        "Scoring & matching engine against custom job requirement criteria",
        "Interactive candidate table view with search, filter, and sorting",
        "Visual analytics dashboards built with Recharts & Tailwind CSS"
      ],
      technologies: ["React", "Tailwind CSS", "Vite", "Flask", "PyPDF2", "python-docx", "Recharts"],
      icon: <Briefcase className="text-emerald-400" size={24} />,
      badgeColor: "border-emerald-500/40 text-emerald-300 bg-emerald-950/40",
      codeUrl: "https://github.com/shreyashkumarsingh/nextHire",
      demoUrl: "https://nexthire-2dkf.onrender.com/"
    },
    {
      title: "Convoy Management System",
      subtitle: "Security & Vehicle Tracking Platform",
      year: "2025",
      description: "Full-stack convoy tracking system built for Port Blair administration using Node.js, Express.js, TypeScript, React, and Tailwind CSS to enhance security and transit monitoring across inter-island checkposts.",
      features: [
        "Real-time vehicle & convoy tracking dashboard",
        "Inter-island checkpost verification workflows",
        "Responsive, high-accessibility UI built with React & Tailwind"
      ],
      technologies: ["Node.js", "Express.js", "TypeScript", "React", "Tailwind CSS"],
      icon: <Database className="text-blue-400" size={24} />,
      badgeColor: "border-blue-500/40 text-blue-300 bg-blue-950/40",
      codeUrl: "https://github.com/shreyashkumarsingh",
    }
  ];

  return (
    <section id="projects" className="py-24 px-6 bg-slate-900 text-slate-100 relative">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            🚀 Featured Projects & Systems
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full"></div>
          <p className="text-slate-400 mt-4 max-w-2xl mx-auto text-sm sm:text-base">
            Real-world software applications engineered across AI classification, machine learning prediction, resume NLP, and backend microservices.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="p-8 rounded-3xl bg-slate-950/80 border border-slate-800 hover:border-slate-700 shadow-2xl backdrop-blur-xl flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800">
                      {project.icon}
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${project.badgeColor}`}>
                      {project.year}
                    </span>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors mb-1">
                  {project.title}
                </h3>
                
                <p className="text-xs font-medium text-cyan-300/80 mb-4">
                  {project.subtitle}
                </p>

                <p className="text-sm text-slate-300 leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Features List */}
                <div className="mb-6 space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Key Features</h4>
                  <ul className="space-y-1.5">
                    {project.features.map((feat, fIdx) => (
                      <li key={fIdx} className="text-xs text-slate-300 flex items-start gap-2">
                        <span className="text-cyan-400 font-bold">•</span>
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
                      className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4 border-t border-slate-850">
                {project.codeUrl && (
                  <a
                    href={project.codeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 font-semibold text-xs transition-colors"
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
                    className="flex items-center gap-2 text-purple-400 hover:text-purple-300 font-semibold text-xs transition-colors"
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
