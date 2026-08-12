import { MapPin, Rocket, Database } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      title: "Software Engineering Intern — Navigation Systems Area",
      company: "Indian Space Research Organisation (ISRO) – ISTRAC",
      location: "Bengaluru, Karnataka",
      period: "May 2026 – June 2026",
      badgeColor: "border-cyan-300 dark:border-cyan-500/40 text-cyan-800 dark:text-cyan-300 bg-cyan-100 dark:bg-cyan-950/40",
      icon: <Rocket className="text-cyan-600 dark:text-cyan-400" size={22} />,
      highlights: [
        "Designed & developed a Real-Time NavIC Scintillation Monitoring & Visualization System for live GNSS telemetry streams at ISRO Telemetry, Tracking and Command Network (ISTRAC).",
        "Built binary packet decoding pipeline to parse raw telemetry frames — extracting sync words, headers, timestamps, and GNSS observables (PRN, CNo, PSR, ADR, Doppler).",
        "Integrated Apache Kafka as real-time streaming backbone with SSL-authenticated connections for multi-station telemetry isolation.",
        "Implemented Scintillation Processing Engine computing ionospheric metrics: S4 Index, Sigma-Phi, Sigma-CCD, and ROTI using statistical filtering.",
        "Developed interactive monitoring dashboard in NiceGUI (migrated from PyQt6) for browser-based real-time visualization of satellite signal quality.",
        "Architected PostgreSQL storage for scintillation metrics with time-range query support (daily, weekly, monthly) and high-volume retention strategies."
      ],
      skills: ["Python", "Apache Kafka", "PostgreSQL", "NiceGUI", "PyQt6", "GNSS / NavIC", "SSL/TLS"]
    },
    {
      title: "Web Development Intern",
      company: "National Informatics Centre (NIC)",
      location: "Andaman & Nicobar Islands",
      period: "May 2025 – June 2025",
      badgeColor: "border-blue-300 dark:border-blue-500/40 text-blue-800 dark:text-blue-300 bg-blue-100 dark:bg-blue-950/40",
      icon: <Database className="text-blue-600 dark:text-blue-400" size={22} />,
      highlights: [
        "Developed a full-stack Convoy Management System using React, Node.js, Express.js, and MySQL for government operational checkpost workflows.",
        "Designed normalized database schemas and built RESTful APIs with Sequelize ORM for efficient data retrieval and backend integration.",
        "Improved system efficiency through modular architecture, optimized API workflows, and collaborative backend integration."
      ],
      skills: ["React", "Node.js", "Express.js", "MySQL", "Sequelize ORM", "REST APIs"]
    }
  ];

  return (
    <section id="experience" className="py-24 px-6 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 relative transition-colors duration-300">
      <div className="container mx-auto max-w-5xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            💼 Work Experience & Engineering Internships
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-cyan-500 dark:to-purple-500 mx-auto rounded-full"></div>
        </div>

        {/* Experience Cards */}
        <div className="space-y-10">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="p-8 rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 shadow-xl dark:shadow-2xl backdrop-blur-xl transition-all duration-300"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                  <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    {exp.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">{exp.title}</h3>
                    <div className="text-sm font-semibold text-blue-600 dark:text-cyan-300 mt-0.5">
                      {exp.company}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:items-end gap-1 text-xs text-slate-500 dark:text-slate-400">
                  <span className={`px-3 py-1 rounded-full font-semibold border ${exp.badgeColor}`}>
                    {exp.period}
                  </span>
                  <div className="flex items-center gap-1.5 mt-1">
                    <MapPin size={14} className="text-slate-400" />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              {/* Highlights List */}
              <ul className="space-y-3 mb-6">
                {exp.highlights.map((item, i) => (
                  <li key={i} className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex items-start gap-2.5">
                    <span className="text-blue-600 dark:text-cyan-400 font-bold text-base mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Tech Tags */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                {exp.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-xs font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
