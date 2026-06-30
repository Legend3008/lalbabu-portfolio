"use client";

import { personalInfo, timeline, skills, achievements } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";
import {
  HiEnvelope,
  HiPhone,
  HiMapPin,
  HiAcademicCap,
  HiBriefcase,
  HiCodeBracket,
  HiTrophy,
  HiArrowDownTray,
  HiPrinter,
} from "react-icons/hi2";

export default function Resume() {
  const topSkills = skills.flatMap((cat) => cat.skills).slice(0, 15);
  const topAchievements = achievements.slice(0, 3);
  const internships = timeline.filter((t) => t.type === "internship").slice(0, 2);
  const education = timeline.find((t) => t.type === "education");

  const handleDownload = () => {
    // In a real app, this would trigger a file download
    alert("Resume download functionality will be implemented in Phase 2.");
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="resume" className="py-20 md:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeading title="Resume" subtitle="My professional summary" />

      <div className="mt-12 max-w-4xl mx-auto">
        <GlassCard className="p-8 md:p-12 relative overflow-hidden print:bg-white print:text-black print:border-none print:shadow-none">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/10 blur-[100px] rounded-full pointer-events-none" />

          {/* Header */}
          <header className="mb-10 relative z-10">
            <h3 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent print:text-black">
              {personalInfo.name}
            </h3>
            <p className="text-gray-400 text-sm md:text-base mt-2 font-medium print:text-gray-600">
              {personalInfo.roles.join(" • ")}
            </p>
            <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-400 print:text-gray-600">
              <span className="flex items-center gap-1.5">
                <HiEnvelope className="w-4 h-4 text-blue-400 print:text-blue-600" />
                {personalInfo.email}
              </span>
              <span className="flex items-center gap-1.5">
                <HiPhone className="w-4 h-4 text-blue-400 print:text-blue-600" />
                {personalInfo.phone}
              </span>
              <span className="flex items-center gap-1.5">
                <HiMapPin className="w-4 h-4 text-blue-400 print:text-blue-600" />
                {personalInfo.location}
              </span>
            </div>
          </header>

          <div className="h-px w-full bg-gradient-to-r from-white/10 via-white/20 to-transparent my-8 print:bg-gray-200" />

          {/* Education */}
          <div className="mb-8 relative z-10">
            <h4 className="text-lg font-semibold text-white flex items-center gap-2 mb-4 print:text-black">
              <HiAcademicCap className="w-5 h-5 text-blue-400 print:text-blue-600" />
              Education
            </h4>
            {education && (
              <div>
                <div className="flex justify-between items-start mb-1">
                  <h5 className="font-medium text-gray-200 print:text-gray-800">{education.title}</h5>
                  <span className="text-sm text-blue-400 font-mono print:text-blue-600">{education.period}</span>
                </div>
                <p className="text-sm text-gray-400 print:text-gray-600">{education.organization}</p>
                <p className="text-sm text-gray-500 mt-2 print:text-gray-700">{education.description}</p>
              </div>
            )}
          </div>

          <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent my-8 print:bg-gray-200" />

          {/* Experience */}
          <div className="mb-8 relative z-10">
            <h4 className="text-lg font-semibold text-white flex items-center gap-2 mb-6 print:text-black">
              <HiBriefcase className="w-5 h-5 text-blue-400 print:text-blue-600" />
              Experience
            </h4>
            <div className="space-y-6">
              {internships.map((job) => (
                <div key={job.id}>
                  <div className="flex justify-between items-start mb-1">
                    <h5 className="font-medium text-gray-200 print:text-gray-800">{job.title}</h5>
                    <span className="text-sm text-blue-400 font-mono print:text-blue-600">{job.period}</span>
                  </div>
                  <p className="text-sm text-gray-400 print:text-gray-600">{job.organization}</p>
                  <p className="text-sm text-gray-500 mt-2 print:text-gray-700">{job.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent my-8 print:bg-gray-200" />

          {/* Skills Grid */}
          <div className="mb-8 relative z-10">
            <h4 className="text-lg font-semibold text-white flex items-center gap-2 mb-4 print:text-black">
              <HiCodeBracket className="w-5 h-5 text-blue-400 print:text-blue-600" />
              Core Competencies
            </h4>
            <div className="flex flex-wrap gap-2">
              {topSkills.map((skill) => (
                <span
                  key={skill.name}
                  className="px-3 py-1.5 text-sm rounded-lg bg-white/5 text-gray-300 border border-white/5 print:bg-gray-100 print:border-gray-200 print:text-gray-800"
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>

          <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent my-8 print:bg-gray-200" />

          {/* Achievements */}
          <div className="relative z-10">
            <h4 className="text-lg font-semibold text-white flex items-center gap-2 mb-4 print:text-black">
              <HiTrophy className="w-5 h-5 text-blue-400 print:text-blue-600" />
              Key Achievements
            </h4>
            <ul className="space-y-3">
              {topAchievements.map((achievement) => (
                <li key={achievement.title} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 flex-shrink-0 print:bg-blue-600" />
                  <div>
                    <span className="text-gray-200 font-medium print:text-gray-800">{achievement.title}</span>
                    <span className="text-gray-400 text-sm ml-2 print:text-gray-600">— {achievement.description}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </GlassCard>

        {/* Actions */}
        <div className="mt-8 flex justify-center gap-4 print:hidden">
          <Button onClick={handleDownload} variant="primary">
            <HiArrowDownTray className="w-5 h-5" />
            Download PDF
          </Button>
          <Button onClick={handlePrint} variant="secondary">
            <HiPrinter className="w-5 h-5" />
            Print Resume
          </Button>
        </div>
      </div>
    </section>
  );
}
