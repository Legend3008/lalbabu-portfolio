'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SiPython,
  SiOpenjdk,
  SiJavascript,
  SiTypescript,
  SiCplusplus,
  SiMysql,
  SiReact,
  SiNextdotjs,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiRedux,
  SiNodedotjs,
  SiExpress,
  SiSpringboot,
  SiPostman,
  SiGraphql,
  SiMongodb,
  SiPostgresql,
  SiFirebase,
  SiRedis,
  SiTensorflow,
  SiPytorch,
  SiPandas,
  SiNumpy,
  SiScikitlearn,
  SiOpenai,

  SiDocker,
  SiKubernetes,
  SiVercel,
  SiGithubactions,
  SiGit,
  SiFigma,
  SiLinux,
} from 'react-icons/si';
import { FaCode, FaAws } from 'react-icons/fa';
import type { IconType } from 'react-icons';

import { skills } from '@/lib/data';
import { cn } from '@/lib/utils';
import SectionHeading from '@/components/ui/SectionHeading';
import SkillBar from '@/components/ui/SkillBar';

const iconMap: Record<string, IconType> = {
  SiPython,
  SiOpenjdk,
  SiJavascript,
  SiTypescript,
  SiCplusplus,
  SiMysql,
  SiReact,
  SiNextdotjs,
  SiHtml5,
  SiCss3: SiCss,
  SiTailwindcss,
  SiRedux,
  SiNodedotjs,
  SiExpress,
  SiSpringboot,
  SiPostman,
  SiGraphql,
  SiMongodb,
  SiPostgresql,
  SiFirebase,
  SiRedis,
  SiTensorflow,
  SiPytorch,
  SiPandas,
  SiNumpy,
  SiScikitlearn,
  SiOpenai,
  SiAmazonwebservices: FaAws,
  SiDocker,
  SiKubernetes,
  SiVercel,
  SiGithubactions,
  SiGit,
  SiVisualstudiocode: FaCode,
  SiFigma,
  SiLinux,
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState(0);

  return (
    <section id="skills" className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Skills & Expertise"
          subtitle="Technologies I work with"
        />

        {/* ── Category tabs ── */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {skills.map((category, idx) => (
            <button
              key={category.title}
              onClick={() => setSelectedCategory(idx)}
              className={cn(
                'px-4 py-2 rounded-xl border text-sm font-medium transition-all',
                idx === selectedCategory
                  ? 'bg-white/10 text-white border-blue-500/50'
                  : 'text-gray-400 border-white/10 hover:text-white hover:border-white/20'
              )}
            >
              {category.title}
            </button>
          ))}
        </div>

        {/* ── Skills grid ── */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              {skills[selectedCategory].skills.map((skill, index) => {
                const IconComp = iconMap[skill.icon];
                return (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    experience={skill.experience}
                    index={index}
                    icon={
                      IconComp ? (
                        <IconComp className="w-5 h-5 text-gray-300" />
                      ) : undefined
                    }
                  />
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
