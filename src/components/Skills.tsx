import { Code, Database, Globe, Settings, Shield, Cpu, Terminal, ExternalLink, Calendar, Layers } from "lucide-react";

const Skills = () => {
  const certifications = [
    {
      title: "Red Hat System Administration I (RH124 - RHA) - Ver. 9.3",
      issuer: "Red Hat",
      issueDate: "2024",
      verifyUrl: "https://www.linkedin.com/in/shreyashkrsingh/details/certifications/1745839101147/single-media-viewer/?profileId=ACoAAFAU-LMBncQ38Wm-B0tgYTDO1jzlBnNTXrI",
      icon: <Terminal className="text-red-400" size={24} />,
      skills: ["System Administration", "Linux", "Bash"]
    },
    {
      title: "AWS Academy Graduate - AWS Academy Cloud Foundations",
      issuer: "Amazon Web Services (AWS)",
      issueDate: "Mar 2025",
      verifyUrl: "https://www.linkedin.com/in/shreyashkrsingh/details/certifications/1741606325608/single-media-viewer/?profileId=ACoAAFAU-LMBncQ38Wm-B0tgYTDO1jzlBnNTXrI",
      icon: <Shield className="text-orange-400" size={24} />,
      skills: ["Cloud Computing", "AWS Infrastructure"]
    },
    {
      title: "Machine Learning with Python",
      issuer: "IBM",
      issueDate: "Dec 2024",
      verifyUrl: "https://www.linkedin.com/in/shreyashkrsingh/details/certifications/1741687357248/single-media-viewer/?profileId=ACoAAFAU-LMBncQ38Wm-B0tgYTDO1jzlBnNTXrI",
      icon: <Cpu className="text-blue-400" size={24} />,
      skills: ["Python", "Machine Learning", "Scikit-Learn"]
    },
    {
      title: "Introduction to Generative AI",
      issuer: "Google Cloud Training",
      issueDate: "Dec 2024",
      verifyUrl: "https://www.linkedin.com/in/shreyashkrsingh/details/certifications/1741687294894/single-media-viewer/?profileId=ACoAAFAU-LMBncQ38Wm-B0tgYTDO1jzlBnNTXrI",
      icon: <Database className="text-emerald-400" size={24} />,
      skills: ["Generative AI", "LLMs"]
    },
    {
      title: "AICTE AWS AI-ML Virtual Internship",
      issuer: "AICTE",
      issueDate: "2024",
      verifyUrl: "https://www.linkedin.com/in/shreyashkrsingh/details/certifications/1741786705581/single-media-viewer/?profileId=ACoAAFAU-LMBncQ38Wm-B0tgYTDO1jzlBnNTXrI",
      icon: <Cpu className="text-purple-400" size={24} />,
      skills: ["AI Pipelines", "AWS ML"]
    },
    {
      title: "Meta Front-End Development & Version Control",
      issuer: "Meta",
      issueDate: "Jul 2024",
      verifyUrl: "https://www.linkedin.com/in/shreyashkrsingh/details/certifications/1741687429858/single-media-viewer/?profileId=ACoAAFAU-LMBncQ38Wm-B0tgYTDO1jzlBnNTXrI",
      icon: <Globe className="text-cyan-400" size={24} />,
      skills: ["React", "JavaScript", "Version Control"]
    }
  ];

  const skillCategories = [
    {
      title: "Languages & Foundations",
      icon: <Code className="text-cyan-400" size={24} />,
      skills: ["Python", "C++", "C", "TypeScript", "JavaScript", "SQL", "HTML5", "CSS3"]
    },
    {
      title: "Data Science, ML & Vision",
      icon: <Cpu className="text-purple-400" size={24} />,
      skills: ["TensorFlow", "PyTorch", "Scikit-Learn", "OpenCV", "Pandas", "NumPy", "Feature Engineering"]
    },
    {
      title: "Frameworks & Backend APIs",
      icon: <Globe className="text-blue-400" size={24} />,
      skills: ["FastAPI", "Flask", "React", "Node.js", "Express.js", "Tailwind CSS", "RESTful APIs"]
    },
    {
      title: "Tools, Databases & Infrastructure",
      icon: <Database className="text-emerald-400" size={24} />,
      skills: ["Docker", "Git & GitHub", "Linux (Red Hat RH124)", "VS Code", "Postman", "MongoDB", "Supabase"]
    },
    {
      title: "Core Engineering Concepts",
      icon: <Layers className="text-amber-400" size={24} />,
      skills: ["Data Structures & Algorithms", "Graph Algorithms", "REST API Architecture", "Computer Vision", "System Design"]
    }
  ];

  return (
    <section id="skills" className="py-24 px-6 bg-slate-950 text-slate-100 relative">
      <div className="container mx-auto max-w-6xl">
        
        {/* Technical Skills Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            🧠 Tech Stack & Categorized Skills
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full"></div>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {skillCategories.map((category, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 shadow-xl backdrop-blur-md hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700">
                  {category.icon}
                </div>
                <h3 className="text-lg font-bold text-white">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 border border-slate-700/60 text-xs font-semibold hover:border-cyan-500/50 hover:text-cyan-300 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            📚 Certifications & Achievements
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full"></div>
        </div>

        {/* Certifications Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-blue-900/60 transition-all duration-300 shadow-lg flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 rounded-lg bg-slate-800">
                    {cert.icon}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <Calendar size={14} />
                    <span>{cert.issueDate}</span>
                  </div>
                </div>

                <h3 className="text-base font-bold text-white mb-2 leading-snug">
                  {cert.title}
                </h3>
                
                <p className="text-xs text-slate-400 font-medium mb-4">
                  {cert.issuer}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {cert.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded bg-slate-800/60 text-slate-300 border border-slate-700/40 text-[10px] font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 text-xs font-semibold transition-colors"
              >
                <ExternalLink size={14} />
                <span>Verify Certificate</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
