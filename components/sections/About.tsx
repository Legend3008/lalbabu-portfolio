'use client';

import { motion } from 'framer-motion';
import {
  HiLightBulb,
  HiAcademicCap,
  HiShieldCheck,
  HiRocketLaunch,
  HiHeart,
  HiPuzzlePiece,
  HiArrowPath,
} from 'react-icons/hi2';
import type { IconType } from 'react-icons';

import { aboutMe } from '@/lib/data';
import {
  fadeInUp,
  staggerContainer,
  slideInLeft,
  slideInRight,
} from '@/lib/utils';
import SectionHeading from '@/components/ui/SectionHeading';
import GlassCard from '@/components/ui/GlassCard';

const iconMap: Record<string, IconType> = {
  HiLightBulb,
  HiAcademicCap,
  HiShieldCheck,
  HiRocketLaunch,
  HiHeart,
  HiPuzzlePiece,
  HiArrowPath,
};

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="About Me" subtitle="Engineer. Builder. Thinker." />

        {/* ── Two-column layout ── */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left – Initials card */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <GlassCard className="p-1">
              <div className="aspect-square rounded-xl bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-cyan-500/20 flex items-center justify-center">
                <span className="text-8xl md:text-9xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  LY
                </span>
              </div>
            </GlassCard>
          </motion.div>

          {/* Right – Introduction + philosophy */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="space-y-4">
              {aboutMe.introduction.map((paragraph, idx) => (
                <p key={idx} className="text-gray-300 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            <blockquote className="mt-6 border-l-2 border-blue-500 pl-6 py-2">
              <p className="italic text-gray-400">{aboutMe.philosophy}</p>
            </blockquote>
          </motion.div>
        </div>

        {/* ── Values grid ── */}
        <motion.div
          className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {aboutMe.values.map((value) => {
            const Icon = iconMap[value.icon];
            return (
              <motion.div key={value.title} variants={fadeInUp}>
                <GlassCard className="p-6">
                  {Icon && <Icon className="w-8 h-8 text-blue-400 mb-3" />}
                  <h3 className="text-lg font-semibold text-white mb-1">
                    {value.title}
                  </h3>
                  <p className="text-sm text-gray-400">{value.description}</p>
                </GlassCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
