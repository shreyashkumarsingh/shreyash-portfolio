import { Activity, Flame, Eye, Sparkles } from "lucide-react";
import { useDarkMode } from "@/contexts/DarkModeContext";

const GitHubStats = () => {
  const { isDarkMode } = useDarkMode();

  const streakTheme = isDarkMode ? "radical" : "default";
  const graphTheme = isDarkMode ? "react-dark" : "github-light";

  return (
    <section id="github-activity" className="py-24 px-6 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 relative transition-colors duration-300">
      <div className="container mx-auto max-w-6xl">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-100 dark:bg-purple-950/60 border border-purple-300 dark:border-purple-800/40 text-purple-800 dark:text-purple-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles size={14} className="text-blue-600 dark:text-cyan-400" />
            <span>Open Source & Activity</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            📈 Live GitHub Stats & Contributions
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-cyan-500 dark:to-purple-500 mx-auto rounded-full"></div>
        </div>

        {/* Visitor & Quick Status Card */}
        <div className="flex justify-center mb-12">
          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg dark:shadow-xl flex flex-wrap items-center justify-center gap-6 text-sm">
            <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
              <Eye className="text-purple-600 dark:text-purple-400" size={18} />
              <span>Profile Visits:</span>
              <img
                src="https://komarev.com/ghpvc/?username=shreyashkumarsingh&color=7928CA&style=flat-square&label=count"
                alt="Visitor Count"
                className="h-5"
              />
            </div>

            <div className="h-4 w-px bg-slate-300 dark:bg-slate-800 hidden sm:block"></div>

            <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
              <Flame className="text-amber-500 dark:text-orange-400" size={18} />
              <span>Active Repositories:</span>
              <span className="font-bold text-blue-600 dark:text-cyan-400">13+ Public Repos</span>
            </div>
          </div>
        </div>

        {/* Streak Stats Card */}
        <div className="flex justify-center mb-12">
          <div className="w-full max-w-3xl p-2 rounded-3xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-xl dark:shadow-2xl overflow-hidden">
            <img
              src={`https://streak-stats.demolab.com/?user=shreyashkumarsingh&theme=${streakTheme}&hide_border=true`}
              alt="GitHub Streak"
              className="w-full h-auto rounded-2xl"
            />
          </div>
        </div>

        {/* Activity Graph */}
        <div className="mb-16">
          <h3 className="text-xl font-bold text-center text-slate-900 dark:text-white mb-6 flex items-center justify-center gap-2">
            <Activity className="text-blue-600 dark:text-cyan-400" size={20} />
            <span>GitHub Contribution Activity Graph</span>
          </h3>

          <div className="p-2 sm:p-4 rounded-3xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-xl dark:shadow-2xl overflow-hidden">
            <img
              src={`https://github-readme-activity-graph.vercel.app/graph?username=shreyashkumarsingh&theme=${graphTheme}&hide_border=true`}
              alt="GitHub Activity Graph"
              className="w-full h-auto rounded-2xl"
            />
          </div>
        </div>

        {/* Contribution Snake Animation */}
        <div className="text-center">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
            🐍 Contribution Snake Animation
          </h3>

          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-xl dark:shadow-2xl flex justify-center items-center overflow-x-auto">
            <img
              src="https://raw.githubusercontent.com/shreyashkumarsingh/shreyashkumarsingh/output/github-contribution-grid-snake.svg"
              alt="Snake Animation"
              className="max-w-full h-auto"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default GitHubStats;
