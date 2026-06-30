'use client';

import { useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { HiXMark } from 'react-icons/hi2';
import { HiOutlineGlobeAlt } from 'react-icons/hi2';
import { SiGithub } from 'react-icons/si';
import type { Project } from '@/lib/data';

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen || !project) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="relative max-w-4xl mx-auto h-full overflow-y-auto py-12 px-4"
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
        >
          <HiXMark className="w-5 h-5 text-white" />
        </button>

        {/* Gradient banner */}
        <div
          className={`h-48 rounded-2xl flex items-end p-8 bg-gradient-to-r ${project.gradient} relative overflow-hidden mb-8`}
        >
          <div className="absolute inset-0 bg-black/30" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold text-white">{project.title}</h2>
            <p className="text-white/80 mt-1 text-lg">{project.tagline}</p>
          </div>
        </div>

        {/* Content sections */}
        <div className="space-y-8">
          {/* Overview */}
          <section>
            <h3 className="text-xl font-semibold text-white mb-3">Overview</h3>
            <p className="text-gray-300 leading-relaxed">{project.description}</p>
          </section>

          {/* The Problem */}
          <section>
            <h3 className="text-xl font-semibold text-white mb-3">The Problem</h3>
            <p className="text-gray-300 leading-relaxed">{project.problem}</p>
          </section>

          {/* The Solution */}
          <section>
            <h3 className="text-xl font-semibold text-white mb-3">The Solution</h3>
            <p className="text-gray-300 leading-relaxed">{project.solution}</p>
          </section>

          {/* Key Features */}
          <section>
            <h3 className="text-xl font-semibold text-white mb-3">Key Features</h3>
            <ul className="space-y-2">
              {project.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-2 text-gray-300">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          </section>

          {/* Tech Stack */}
          <section>
            <h3 className="text-xl font-semibold text-white mb-3">Tech Stack</h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* Challenges */}
          <section>
            <h3 className="text-xl font-semibold text-white mb-3">Challenges</h3>
            <p className="text-gray-300 leading-relaxed">{project.challenges}</p>
          </section>

          {/* Lessons Learned */}
          <section>
            <h3 className="text-xl font-semibold text-white mb-3">Lessons Learned</h3>
            <p className="text-gray-300 leading-relaxed">{project.lessons}</p>
          </section>

          {/* Links */}
          <section className="flex flex-wrap gap-4 pt-4 pb-8">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors"
              >
                <SiGithub className="w-5 h-5" />
                GitHub
              </a>
            )}
            {project.liveDemo && project.liveDemo !== '#' && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:shadow-lg hover:shadow-blue-500/25 transition-all"
              >
                <HiOutlineGlobeAlt className="w-5 h-5" />
                Live Demo
              </a>
            )}
          </section>
        </div>
      </motion.div>
    </motion.div>
  );
}
