'use client';

import { type ReactNode } from 'react';
import { motion } from 'framer-motion';

interface SkillBarProps {
  name: string;
  level: number;
  icon: ReactNode;
  experience: string;
  index: number;
}

export default function SkillBar({ name, level, icon, experience, index }: SkillBarProps) {
  return (
    <div className="flex items-center gap-4 w-full">
      {/* Icon */}
      <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center shrink-0 text-lg text-gray-300">
        {icon}
      </div>

      {/* Name + Progress Bar */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-sm font-medium text-white truncate">{name}</span>
        </div>
        <div className="h-2 w-full rounded-full bg-white/[0.06] overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
            initial={{ width: '0%' }}
            whileInView={{ width: `${level}%` }}
            transition={{ duration: 1, delay: index * 0.1, ease: 'easeOut' }}
            viewport={{ once: true }}
          />
        </div>
      </div>

      {/* Percentage + Experience */}
      <div className="flex items-center gap-2 shrink-0">
        <span className="text-sm text-gray-400 tabular-nums">{level}%</span>
        <span className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-gray-400 whitespace-nowrap">
          {experience}
        </span>
      </div>
    </div>
  );
}
