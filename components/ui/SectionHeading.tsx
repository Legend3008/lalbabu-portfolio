'use client';

import { motion } from 'framer-motion';
import { cn, fadeInUp } from '@/lib/utils';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export default function SectionHeading({ title, subtitle, align = 'center' }: SectionHeadingProps) {
  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      className={cn(
        'mb-16',
        align === 'center' ? 'text-center' : 'text-left'
      )}
    >
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
        {title}
      </h2>

      {/* Animated gradient accent line */}
      <div
        className={cn(
          'w-20 h-1 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 mt-4',
          align === 'center' ? 'mx-auto' : ''
        )}
      />

      {subtitle && (
        <p
          className={cn(
            'text-gray-400 mt-4 max-w-2xl text-base md:text-lg',
            align === 'center' ? 'mx-auto' : ''
          )}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
