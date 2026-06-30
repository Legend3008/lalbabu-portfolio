"use client";

import { motion } from "framer-motion";
import { achievements } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { fadeInUp } from "@/lib/utils";
import {
  HiTrophy,
  HiDocumentCheck,
  HiCodeBracket,
  HiPencilSquare,
  HiAcademicCap,
  HiCommandLine,
} from "react-icons/hi2";

const iconMap: Record<string, React.ElementType> = {
  HiTrophy,
  HiDocumentCheck,
  HiCodeBracket,
  HiPencilSquare,
  HiAcademicCap,
  HiCommandLine,
};

export default function Achievements() {
  return (
    <section id="achievements" className="py-20 md:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeading title="Achievements" subtitle="Milestones along the way" />

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {achievements.map((achievement, index) => {
          const IconComp = iconMap[achievement.icon];
          const isFeatured = index === 0;

          return (
            <motion.div
              key={achievement.title}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className={isFeatured ? "md:col-span-2 lg:col-span-2" : "col-span-1"}
            >
              <GlassCard className="p-6 h-full flex flex-col justify-between hover:bg-white/[0.05] transition-colors">
                <div>
                  {IconComp && <IconComp className="w-8 h-8 text-blue-400 mb-4" />}
                  <span className="text-xs px-2 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-3 inline-block">
                    {achievement.category}
                  </span>
                  <h3 className="text-lg font-bold text-white mb-2">
                    {achievement.title}
                  </h3>
                  <p className="text-gray-400 text-sm">{achievement.description}</p>
                </div>
                <div className="text-sm text-gray-500 mt-4 font-mono">
                  {achievement.year}
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
