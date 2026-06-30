'use client';

import { motion } from 'framer-motion';
import { HiArrowDownTray, HiChevronDown } from 'react-icons/hi2';
import { SiGithub, SiX, SiInstagram } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';

import { personalInfo } from '@/lib/data';
import { fadeInUp, staggerContainer } from '@/lib/utils';
import TypeWriter from '@/components/ui/TypeWriter';
import ParticleField from '@/components/ui/ParticleField';
import GradientBlob from '@/components/ui/GradientBlob';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import Button from '@/components/ui/Button';

const socialLinks = [
  { icon: SiGithub, href: personalInfo.social.github },
  { icon: FaLinkedin, href: personalInfo.social.linkedin },
  { icon: SiX, href: personalInfo.social.twitter },
  { icon: SiInstagram, href: personalInfo.social.instagram },
];

const stats = [
  { value: 5, suffix: '+', label: 'Years Learning' },
  { value: 30, suffix: '+', label: 'Projects Built' },
  { value: 20, suffix: '+', label: 'Technologies' },
  { value: 500, suffix: '+', label: 'GitHub Commits' },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden"
    >
      {/* ── Background layers ── */}
      <div className="absolute inset-0 pointer-events-none">
        <ParticleField />
      </div>
      <div className="absolute inset-0 pointer-events-none">
        <GradientBlob />
      </div>

      {/* ── Content ── */}
      <motion.div
        className="relative z-10 text-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {/* Greeting */}
        <motion.p
          variants={fadeInUp}
          className="text-lg md:text-xl text-gray-400 mb-4"
        >
          Hello, I&apos;m
        </motion.p>

        {/* Name */}
        <motion.h1
          variants={fadeInUp}
          className="text-5xl md:text-7xl lg:text-8xl font-bold bg-gradient-to-r from-white via-white to-gray-500 bg-clip-text text-transparent mb-6"
        >
          {personalInfo.name}
        </motion.h1>

        {/* Roles */}
        <motion.div
          variants={fadeInUp}
          className="text-xl md:text-2xl text-blue-400 h-8"
        >
          <TypeWriter words={personalInfo.roles} />
        </motion.div>

        {/* Mission */}
        <motion.p
          variants={fadeInUp}
          className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mt-6 mb-10"
        >
          {personalInfo.mission}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={fadeInUp}
          className="flex flex-wrap justify-center gap-4"
        >
          <Button href="#projects">View Projects</Button>
          <Button variant="secondary" href="#contact">
            Contact Me
          </Button>
          <Button variant="ghost">
            <HiArrowDownTray className="w-4 h-4 mr-2" />
            Download Resume
          </Button>
        </motion.div>

        {/* Social Links */}
        <motion.div
          variants={fadeInUp}
          className="flex justify-center gap-4 mt-8"
        >
          {socialLinks.map(({ icon: Icon, href }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-blue-500/50 transition-all"
            >
              <Icon className="w-5 h-5" />
            </a>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={fadeInUp}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 w-full max-w-3xl mx-auto"
        >
          {stats.map((stat) => (
            <AnimatedCounter
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </motion.div>
      </motion.div>

      {/* ── Scroll indicator ── */}
      <motion.div
        className="absolute bottom-8 text-gray-500"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <HiChevronDown className="w-6 h-6" />
      </motion.div>
    </section>
  );
}
