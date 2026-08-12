import { Code, Database, Globe, Shield, Cpu, Terminal, Layers, Server, Activity, Lock } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      title: "Languages",
      icon: <Code className="text-blue-600 dark:text-cyan-400" size={22} />,
      skills: ["Python", "JavaScript (ES6+)", "TypeScript", "SQL", "C++"]
    },
    {
      title: "Frontend Development",
      icon: <Globe className="text-blue-600 dark:text-blue-400" size={22} />,
      skills: ["React.js", "TypeScript", "Tailwind CSS", "Vite", "NiceGUI", "PyQt6"]
    },
    {
      title: "Backend Development",
      icon: <Server className="text-purple-600 dark:text-purple-400" size={22} />,
      skills: ["Node.js", "Express.js", "FastAPI", "Flask", "REST APIs"]
    },
    {
      title: "Databases & Storage",
      icon: <Database className="text-emerald-600 dark:text-emerald-400" size={22} />,
      skills: ["MongoDB", "PostgreSQL", "MySQL", "Supabase", "MongoDB Atlas"]
    },
    {
      title: "AI / ML Pipelines",
      icon: <Cpu className="text-rose-600 dark:text-rose-400" size={22} />,
      skills: ["scikit-learn", "TF-IDF Vectorization", "NLP", "ML Inference Pipelines", "Model Deployment"]
    },
    {
      title: "Real-Time & Streaming",
      icon: <Activity className="text-amber-600 dark:text-amber-400" size={22} />,
      skills: ["Apache Kafka", "WebSockets", "SSL/TLS Configuration", "NavIC GNSS Telemetry Streams"]
    },
    {
      title: "DevOps & Cloud",
      icon: <Terminal className="text-teal-600 dark:text-teal-400" size={22} />,
      skills: ["Docker", "Docker Compose", "Gunicorn", "Render", "Vercel", "Linux / Unix (RH124)"]
    },
    {
      title: "Security & Tools",
      icon: <Lock className="text-indigo-600 dark:text-indigo-400" size={22} />,
      skills: ["JWT Authentication", "bcrypt", "Role-Based Access Control (RBAC)", "CORS", "Git", "Postman", "Sequelize ORM", "SQLAlchemy"]
    }
  ];

  return (
    <section id="skills" className="py-24 px-6 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 relative transition-colors duration-300">
      <div className="container mx-auto max-w-6xl">
        
        {/* Technical Skills Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            🧠 Technical Skills & Architecture Stack
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-cyan-500 dark:to-purple-500 mx-auto rounded-full"></div>
        </div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 shadow-md dark:shadow-xl backdrop-blur-md hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    {category.icon}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">{category.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-950 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800 text-xs font-medium hover:border-blue-500/40 dark:hover:border-cyan-500/40 hover:text-blue-600 dark:hover:text-cyan-300 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
