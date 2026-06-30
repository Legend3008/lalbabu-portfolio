'use client';

import { motion } from 'framer-motion';

import { timeline } from '@/lib/data';
import { fadeInUp } from '@/lib/utils';
import SectionHeading from '@/components/ui/SectionHeading';
import GlassCard from '@/components/ui/GlassCard';

const typeBadgeStyles: Record<string, string> = {
  education: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  internship: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  project: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  certification: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  achievement: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
};

export default function Experience() {
  return (
    <section id="experience" className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Experience & Journey"
          subtitle="My path in technology"
        />

        {/* ── Timeline container ── */}
        <div className="mt-16 relative">
          {/* Center line */}
          <div className="absolute left-6 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500/50 via-purple-500/50 to-cyan-500/50" />

          {timeline.map((entry, index) => {
            const isLeft = index % 2 === 0;

            return (
              <motion.div
                key={entry.id}
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className={`mb-12 relative flex ${
                  isLeft
                    ? 'md:w-1/2 md:pr-12 md:ml-0'
                    : 'md:w-1/2 md:pl-12 md:ml-auto'
                } pl-14`}
              >
                {/* Timeline dot */}
                <div
                  className={`absolute left-[18px] top-6 w-4 h-4 rounded-full bg-blue-500 border-4 border-gray-950 ${
                    isLeft
                      ? 'md:left-auto md:right-[-8px]'
                      : 'md:left-[-8px]'
                  }`}
                />

                {/* Card */}
                <GlassCard className="p-6 w-full">
                  {/* Type badge */}
                  <span
                    className={`text-xs px-2 py-1 rounded-full border inline-block mb-3 capitalize ${
                      typeBadgeStyles[entry.type] ?? ''
                    }`}
                  >
                    {entry.type}
                  </span>

                  <h3 className="text-xl font-bold text-white">
                    {entry.title}
                  </h3>
                  <p className="text-gray-400">{entry.organization}</p>
                  <p className="text-sm text-blue-400 mt-1">{entry.period}</p>
                  <p className="text-gray-300 mt-3">{entry.description}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mt-3">
                    {entry.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 text-xs rounded-full bg-white/5 text-gray-400 border border-white/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
