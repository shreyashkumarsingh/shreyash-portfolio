import { useState, useEffect } from "react";
import { ChevronDown, Mail, MapPin, FileText, Github, Linkedin, Sparkles, Rocket } from "lucide-react";

const Hero = () => {
  const roles = [
    "Data Science & Engineering Student",
    "Space Tech & Satellite Navigation Enthusiast",
    "Machine Learning & AI Developer",
    "Backend Systems & API Engineer",
  ];

  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        setFade(true);
      }, 300);
    }, 3200);

    return () => clearInterval(interval);
  }, []);

  const scrollToAbout = () => {
    const aboutSection = document.getElementById("about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center pt-24 pb-16 px-6 relative overflow-hidden bg-slate-950 text-slate-100">
      {/* Background Decorative Gradients */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl pointer-events-none animate-pulse"></div>
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="grid md:grid-cols-12 gap-12 items-center">
          {/* Left Side - Content */}
          <div className="md:col-span-7 text-center md:text-left space-y-6">
            
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-950/60 border border-blue-800/40 text-blue-300 text-xs font-semibold tracking-wide uppercase shadow-sm">
              <Rocket size={14} className="text-cyan-400 animate-bounce" />
              <span>KIIT University • B.Tech Computer Science & Engineering</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Hi, I'm{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">
                Shreyash Kumar Singh
              </span>
            </h1>

            <div className="h-12 flex items-center justify-center md:justify-start">
              <h2
                className={`text-xl sm:text-2xl font-medium text-cyan-300 transition-opacity duration-300 flex items-center gap-2 ${
                  fade ? "opacity-100" : "opacity-0"
                }`}
              >
                <Sparkles size={20} className="text-purple-400 shrink-0" />
                <span>{roles[currentRoleIndex]}</span>
              </h2>
            </div>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              Passionate about engineering data-driven platforms, machine learning pipelines, and backend microservices. Driven by a keen focus on **space technology** and **satellite navigation systems**.
            </p>
            
            {/* Quick Details */}
            <div className="flex flex-wrap justify-center md:justify-start gap-6 text-sm text-slate-400 pt-2">
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-cyan-400" />
                <span>Bhubaneswar & Port Blair, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} className="text-purple-400" />
                <span>shreyashkrsingh@gmail.com</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-4">
              <button
                onClick={scrollToAbout}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-medium px-7 py-3 rounded-xl shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 transition-all duration-300 hover:-translate-y-0.5"
              >
                Explore Portfolio
              </button>
              <a
                href="https://github.com/shreyashkumarsingh"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-slate-900 border border-slate-800 text-slate-200 hover:border-slate-700 hover:bg-slate-850 px-6 py-3 rounded-xl font-medium transition-all duration-300"
              >
                <Github size={18} />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/shreyashkrsingh/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-slate-900 border border-blue-900/50 text-blue-400 hover:bg-blue-950/40 px-6 py-3 rounded-xl font-medium transition-all duration-300"
              >
                <Linkedin size={18} />
                <span>LinkedIn</span>
              </a>
              <a
                href="https://drive.google.com/file/d/1CBYmWBqj740E89fqejePGNmq9gPWIoeD/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-emerald-950/40 border border-emerald-800/50 text-emerald-300 hover:bg-emerald-900/40 px-6 py-3 rounded-xl font-medium transition-all duration-300"
              >
                <FileText size={18} />
                <span>Resume</span>
              </a>
            </div>
          </div>

          {/* Right Side - Visual Circular Profile Image */}
          <div className="md:col-span-5 flex justify-center">
            <div className="relative group">
              <div className="w-72 h-72 sm:w-80 sm:h-80 bg-gradient-to-br from-cyan-500 via-blue-600 to-purple-600 rounded-full opacity-25 blur-2xl absolute -inset-3 group-hover:opacity-40 transition-opacity duration-500"></div>
              
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-full p-1.5 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 shadow-2xl backdrop-blur-xl">
                <img
                  src="/profile-photo/0eddf17e-3ec0-4bd3-9789-d7da4a117284.jpg"
                  alt="Shreyash Kumar Singh"
                  className="w-full h-full rounded-full object-cover object-center border-2 border-slate-900 shadow-inner"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center mt-12">
          <button
            onClick={scrollToAbout}
            aria-label="Scroll down"
            className="p-2 rounded-full bg-slate-900/80 border border-slate-800 text-cyan-400 animate-bounce hover:text-cyan-300 transition-colors"
          >
            <ChevronDown size={24} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
