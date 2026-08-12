import { GraduationCap, Code, Target, Satellite, Cpu, Terminal, Eye, Layers, ShieldCheck } from "lucide-react";

const About = () => {
  const focusAreas = [
    {
      title: "Real-Time & GNSS Telemetry",
      description: "Apache Kafka streaming, SSL/TLS security, binary protocol decoding, and NavIC scintillation metrics processing at ISRO (ISTRAC).",
      icon: <Satellite className="text-blue-600 dark:text-cyan-400" size={24} />,
      gradient: "bg-blue-50/70 dark:bg-cyan-500/10 border-blue-200 dark:border-cyan-500/30",
    },
    {
      title: "Applied AI & ML Pipelines",
      description: "TF-IDF vectorization, scikit-learn classification, NLP resume parsing, and behavioral analytics with lazy model loading.",
      icon: <Cpu className="text-purple-600 dark:text-purple-400" size={24} />,
      gradient: "bg-purple-50/70 dark:bg-purple-500/10 border-purple-200 dark:border-purple-500/30",
    },
    {
      title: "Full Stack & Microservices",
      description: "React, Node.js/Express, FastAPI, Flask, JWT authentication, RBAC workflows, and Docker Compose orchestration.",
      icon: <Code className="text-indigo-600 dark:text-blue-400" size={24} />,
      gradient: "bg-indigo-50/70 dark:bg-blue-500/10 border-indigo-200 dark:border-blue-500/30",
    },
    {
      title: "Databases & Streaming",
      description: "PostgreSQL time-series telemetry storage, MongoDB Atlas indexing, MySQL normalized schemas, and Apache Kafka topics.",
      icon: <Layers className="text-emerald-600 dark:text-emerald-400" size={24} />,
      gradient: "bg-emerald-50/70 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/30",
    },
    {
      title: "Security & Cloud DevOps",
      description: "JWT auth with bcrypt, CORS configuration, SSL-authenticated Kafka connections, Docker containerization, and Render/Vercel deployment.",
      icon: <ShieldCheck className="text-rose-600 dark:text-rose-400" size={24} />,
      gradient: "bg-rose-50/70 dark:bg-rose-500/10 border-rose-200 dark:border-rose-500/30",
    },
    {
      title: "GUI & Real-Time Dashboards",
      description: "NiceGUI, PyQt6, React dashboards, WebSockets, and real-time visualization of GNSS signal observables.",
      icon: <Eye className="text-amber-600 dark:text-amber-400" size={24} />,
      gradient: "bg-amber-50/70 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/30",
    },
  ];

  return (
    <section id="about" className="py-24 px-6 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 relative transition-colors duration-300">
      <div className="container mx-auto max-w-6xl">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            👨‍💻 Professional Summary & Academic Background
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-cyan-500 dark:to-purple-500 mx-auto rounded-full"></div>
        </div>

        {/* Bio Grid */}
        <div className="grid lg:grid-cols-12 gap-10 items-start mb-20">
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-2xl font-bold text-blue-600 dark:text-cyan-300">
              Full Stack Engineer with Applied AI/ML & Real-Time Systems Expertise
            </h3>
            
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Full Stack Engineer building production-deployed systems using <strong className="font-semibold text-slate-900 dark:text-white">React, Node.js, FastAPI, Flask</strong>, and machine learning pipelines. Hands-on experience in <strong className="font-semibold text-slate-900 dark:text-white">real-time data streaming (Apache Kafka)</strong>, <strong className="font-semibold text-slate-900 dark:text-white">GNSS signal processing (NavIC at ISRO ISTRAC)</strong>, <strong className="font-semibold text-slate-900 dark:text-white">microservices architecture</strong>, <strong className="font-semibold text-slate-900 dark:text-white">secure authentication (JWT / RBAC)</strong>, and <strong className="font-semibold text-slate-900 dark:text-white">containerized cloud deployments (Docker)</strong>.
            </p>
            
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Proven ability to deliver end-to-end solutions — from binary protocol decoding of raw space telemetry frames to building modern interactive web dashboards and scalable REST APIs.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4">
              <div className="p-4 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 rounded-2xl text-center shadow-md">
                <div className="text-3xl font-extrabold text-blue-600 dark:text-cyan-400">8.10</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">KIIT CGPA (/10)</div>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 rounded-2xl text-center shadow-md">
                <div className="text-3xl font-extrabold text-purple-600 dark:text-purple-400">ISRO</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">ISTRAC Intern</div>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 rounded-2xl text-center shadow-md col-span-2 sm:col-span-1">
                <div className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">96%</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">Class X (CBSE)</div>
              </div>
            </div>
          </div>

          {/* Education Breakdown */}
          <div className="lg:col-span-5 space-y-4">
            <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
              <GraduationCap className="text-blue-600 dark:text-cyan-400" size={22} />
              <span>Education</span>
            </h4>

            <div className="p-5 bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 rounded-2xl space-y-2 shadow-sm">
              <div className="flex justify-between items-start">
                <h5 className="font-bold text-slate-900 dark:text-white text-base">KIIT University</h5>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-cyan-950 text-blue-800 dark:text-cyan-300 border border-blue-200 dark:border-cyan-800/50">Expected 2027</span>
              </div>
              <p className="text-xs font-semibold text-blue-600 dark:text-cyan-300">B.Tech in Computer Science & Communication Engineering</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Bhubaneswar, Odisha • <span className="text-slate-800 dark:text-slate-200 font-semibold">CGPA: 8.10 / 10</span></p>
            </div>

            <div className="p-5 bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 rounded-2xl space-y-2 shadow-sm">
              <div className="flex justify-between items-start">
                <h5 className="font-bold text-slate-900 dark:text-white text-base">Vivekananda Kendra Vidyalaya (CBSE)</h5>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">May 2023</span>
              </div>
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">Class XII (Senior Secondary)</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Port Blair, A&N Islands • <span className="text-slate-800 dark:text-slate-200 font-semibold">Score: 80%</span></p>
            </div>

            <div className="p-5 bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 rounded-2xl space-y-2 shadow-sm">
              <div className="flex justify-between items-start">
                <h5 className="font-bold text-slate-900 dark:text-white text-base">Vivekananda Kendra Vidyalaya (CBSE)</h5>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">May 2021</span>
              </div>
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">Class X (Secondary)</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Port Blair, A&N Islands • <span className="text-slate-800 dark:text-slate-200 font-semibold">Score: 96%</span></p>
            </div>
          </div>
        </div>

        {/* Current Focus Grid */}
        <div>
          <h3 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-8">
            🎯 Applied Technical Domains
          </h3>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {focusAreas.map((area, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-2xl ${area.gradient} border backdrop-blur-md shadow-md dark:shadow-xl hover:-translate-y-1 transition-all duration-300`}
              >
                <div className="flex items-center gap-3 mb-3">
                  {area.icon}
                  <h4 className="font-bold text-slate-900 dark:text-white text-base">{area.title}</h4>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {area.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
