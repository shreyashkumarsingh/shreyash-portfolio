import { GraduationCap, Code, Target, Satellite, Cpu, Terminal, Eye, Layers } from "lucide-react";

const About = () => {
  const focusAreas = [
    {
      title: "Space Tech & SatNav",
      description: "Keen interest in satellite navigation systems, orbital calculations, and space technology application pipelines.",
      icon: <Satellite className="text-cyan-400" size={24} />,
      gradient: "from-cyan-500/10 to-blue-500/10 border-cyan-500/30",
    },
    {
      title: "Machine Learning & AI",
      description: "Supervised & unsupervised learning models, prediction pipelines, feature extraction, and model deployment.",
      icon: <Cpu className="text-purple-400" size={24} />,
      gradient: "from-purple-500/10 to-indigo-500/10 border-purple-500/30",
    },
    {
      title: "Backend API Architecture",
      description: "Building scalable RESTful APIs, JWT authentication microservices, and database optimization with FastAPI & Node.js.",
      icon: <Code className="text-blue-400" size={24} />,
      gradient: "from-blue-500/10 to-cyan-500/10 border-blue-500/30",
    },
    {
      title: "Computer Vision",
      description: "Image processing algorithms, facial recognition pipelines, and feature detection with OpenCV and Python.",
      icon: <Eye className="text-emerald-400" size={24} />,
      gradient: "from-emerald-500/10 to-teal-500/10 border-emerald-500/30",
    },
    {
      title: "Linux Systems & Bash",
      description: "Red Hat System Administration certified, shell scripting, environment configuration, and container deployment.",
      icon: <Terminal className="text-rose-400" size={24} />,
      gradient: "from-rose-500/10 to-pink-500/10 border-rose-500/30",
    },
    {
      title: "Algorithms & Data Structures",
      description: "Graph algorithms, time/space complexity optimizations, array manipulation, and algorithmic problem solving.",
      icon: <Layers className="text-amber-400" size={24} />,
      gradient: "from-amber-500/10 to-orange-500/10 border-amber-500/30",
    },
  ];

  return (
    <section id="about" className="py-24 px-6 bg-slate-900 text-slate-100 relative">
      <div className="container mx-auto max-w-6xl">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            👨‍💻 About Me & Academic Focus
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full"></div>
        </div>

        {/* Bio Grid */}
        <div className="grid md:grid-cols-2 gap-10 items-center mb-16">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-cyan-300">
              🎓 B.Tech – Data Science & Engineering
            </h3>
            <p className="text-lg text-slate-300 leading-relaxed">
              I am a student at **KIIT University, Bhubaneswar (2023–2027)**, specializing in **Data Science and Engineering**.
            </p>
            <p className="text-base text-slate-400 leading-relaxed">
              My technical journey is centered around engineering intelligent data systems, production-ready machine learning solutions, and robust web applications. I combine core software engineering principles with specialized interests in **space technology** and **satellite navigation systems**.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4">
              <div className="p-4 bg-slate-800/80 border border-slate-700/60 rounded-2xl text-center shadow-lg">
                <div className="text-3xl font-extrabold text-cyan-400">2027</div>
                <div className="text-xs text-slate-400 font-medium mt-1">Expected Graduation</div>
              </div>
              <div className="p-4 bg-slate-800/80 border border-slate-700/60 rounded-2xl text-center shadow-lg">
                <div className="text-3xl font-extrabold text-purple-400">KIIT</div>
                <div className="text-xs text-slate-400 font-medium mt-1">University</div>
              </div>
              <div className="p-4 bg-slate-800/80 border border-slate-700/60 rounded-2xl text-center shadow-lg col-span-2 sm:col-span-1">
                <div className="text-3xl font-extrabold text-emerald-400">RH124</div>
                <div className="text-xs text-slate-400 font-medium mt-1">Red Hat Certified</div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-6 bg-gradient-to-r from-blue-950/40 to-slate-900 border border-blue-800/40 rounded-2xl flex items-start gap-4">
              <GraduationCap className="text-cyan-400 shrink-0 mt-1" size={28} />
              <div>
                <h4 className="font-bold text-white mb-1">Academic Specialty</h4>
                <p className="text-sm text-slate-300">
                  Data Science & Engineering curriculum covering algorithms, database architectures, ML pipelines, and software engineering.
                </p>
              </div>
            </div>

            <div className="p-6 bg-gradient-to-r from-purple-950/40 to-slate-900 border border-purple-800/40 rounded-2xl flex items-start gap-4">
              <Code className="text-purple-400 shrink-0 mt-1" size={28} />
              <div>
                <h4 className="font-bold text-white mb-1">Practical System Building</h4>
                <p className="text-sm text-slate-300">
                  Proven experience engineering AI ticket classifiers (SupportDeskAI), burnout prediction platforms (focusFlowAI), and AI resume screeners (nextHire).
                </p>
              </div>
            </div>

            <div className="p-6 bg-gradient-to-r from-cyan-950/40 to-slate-900 border border-cyan-800/40 rounded-2xl flex items-start gap-4">
              <Target className="text-emerald-400 shrink-0 mt-1" size={28} />
              <div>
                <h4 className="font-bold text-white mb-1">Core Aspiration</h4>
                <p className="text-sm text-slate-300">
                  Building scalable software systems and contributing to innovative technological advances in data science, AI, and space tech applications.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Current Focus Grid */}
        <div>
          <h3 className="text-2xl font-bold text-center text-white mb-8">
            🎯 Current Focus & Specialized Domains
          </h3>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {focusAreas.map((area, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-2xl bg-gradient-to-br ${area.gradient} border backdrop-blur-md shadow-xl hover:-translate-y-1 transition-all duration-300`}
              >
                <div className="flex items-center gap-3 mb-3">
                  {area.icon}
                  <h4 className="font-bold text-white text-lg">{area.title}</h4>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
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
