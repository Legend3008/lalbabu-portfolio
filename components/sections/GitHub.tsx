"use client";

import { githubData } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { SiGithub } from "react-icons/si";

export default function GitHub() {
  return (
    <section id="github" className="py-20 md:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeading title="GitHub Activity" subtitle="Open source contributions and projects" />

      {/* Top Stats */}
      <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Public Repos", value: githubData.publicRepos },
          { label: "Followers", value: githubData.followers },
          { label: "Total Stars", value: githubData.totalStars },
          { label: "Contributions", value: githubData.contributions },
        ].map((stat) => (
          <GlassCard key={stat.label} className="p-6 text-center">
            <div className="text-3xl font-bold text-white">{stat.value}</div>
            <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
          </GlassCard>
        ))}
      </div>

      {/* Contribution Heatmap */}
      <div className="mt-8">
        <GlassCard className="p-6 overflow-hidden">
          <h3 className="text-lg font-semibold text-white mb-6">Contribution Activity</h3>
          
          <div className="overflow-x-auto pb-4 custom-scrollbar">
            <div className="flex gap-1 min-w-max">
              {githubData.contributionWeeks.map((week, weekIdx) => (
                <div key={weekIdx} className="flex flex-col gap-1">
                  {week.map((level, dayIdx) => {
                    let colorClass = "bg-white/[0.03]";
                    if (level === 1) colorClass = "bg-emerald-900";
                    else if (level === 2) colorClass = "bg-emerald-700";
                    else if (level === 3) colorClass = "bg-emerald-500";
                    else if (level === 4) colorClass = "bg-emerald-400";

                    return (
                      <div
                        key={`${weekIdx}-${dayIdx}`}
                        className={`w-3 h-3 rounded-sm ${colorClass}`}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex items-center gap-2 mt-4 text-xs text-gray-500 justify-end">
            <span>Less</span>
            <div className="w-3 h-3 rounded-sm bg-white/[0.03]" />
            <div className="w-3 h-3 rounded-sm bg-emerald-900" />
            <div className="w-3 h-3 rounded-sm bg-emerald-700" />
            <div className="w-3 h-3 rounded-sm bg-emerald-500" />
            <div className="w-3 h-3 rounded-sm bg-emerald-400" />
            <span>More</span>
          </div>
        </GlassCard>
      </div>

      {/* Language Usage */}
      <div className="mt-8">
        <GlassCard className="p-6">
          <h3 className="text-lg font-semibold text-white mb-6">Most Used Languages</h3>
          
          <div className="w-full h-3 rounded-full overflow-hidden flex">
            {githubData.languages.map((lang, idx) => (
              <div
                key={lang.name}
                className={`h-full ${idx === 0 ? "rounded-l-full" : ""} ${
                  idx === githubData.languages.length - 1 ? "rounded-r-full" : ""
                }`}
                style={{
                  width: `${lang.percentage}%`,
                  backgroundColor: lang.color,
                }}
              />
            ))}
          </div>
          
          <div className="flex flex-wrap gap-4 mt-6">
            {githubData.languages.map((lang) => (
              <div key={lang.name} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: lang.color }}
                />
                <span className="text-sm text-gray-300 font-medium">{lang.name}</span>
                <span className="text-sm text-gray-500">{lang.percentage}%</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Pinned Repositories */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {githubData.pinnedRepos.map((repo) => (
          <GlassCard key={repo.name} className="p-6 flex flex-col h-full hover:bg-white/[0.05] transition-colors cursor-pointer group">
            <div className="flex items-center gap-2 mb-3">
              <SiGithub className="text-gray-400 group-hover:text-white transition-colors" />
              <h4 className="text-blue-400 font-semibold group-hover:text-blue-300 transition-colors">
                {repo.name}
              </h4>
            </div>
            
            <p className="text-sm text-gray-400 mb-6 flex-grow">
              {repo.description}
            </p>
            
            <div className="flex items-center gap-4 text-xs text-gray-500 mt-auto">
              <div className="flex items-center gap-1.5">
                <div
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: repo.languageColor }}
                />
                <span>{repo.language}</span>
              </div>
              <div className="flex items-center gap-1">
                <span>★</span>
                <span>{repo.stars}</span>
              </div>
              <div className="flex items-center gap-1">
                <span>⑂</span>
                <span>{repo.forks}</span>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
