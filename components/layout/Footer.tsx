'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { SiGithub, SiX, SiInstagram } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';
import { personalInfo, navLinks } from '@/lib/data';

const socialLinks = [
  { icon: SiGithub, href: personalInfo.social.github, label: 'GitHub' },
  { icon: FaLinkedin, href: personalInfo.social.linkedin, label: 'LinkedIn' },
  { icon: SiX, href: personalInfo.social.twitter, label: 'X / Twitter' },
  { icon: SiInstagram, href: personalInfo.social.instagram, label: 'Instagram' },
];

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
];

const technologies = ['React', 'Next.js', 'TypeScript', 'Python', 'AI/ML'];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    // TODO: integrate with newsletter API
    setSubmitted(true);
    setEmail('');
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <footer className="bg-black/30 backdrop-blur-sm border-t border-white/[0.05]">
      {/* Top gradient divider */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* ─── 4-column grid ──────────────────────────────── */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {/* Col 1 – Brand */}
          <div>
            <h3 className="mb-2 text-xl font-bold text-white">
              {personalInfo.name}
            </h3>
            <div className="flex gap-4">
              <a href={personalInfo.social.github} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-blue-500/50 transition-all">
                <SiGithub className="w-5 h-5" />
              </a>
              <a href={personalInfo.social.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-blue-500/50 transition-all">
                <FaLinkedin className="w-5 h-5" />
              </a>
              <a href={personalInfo.social.twitter} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-blue-500/50 transition-all">
                <SiX className="w-5 h-5" />
              </a>
              <a href={personalInfo.social.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-blue-500/50 transition-all">
                <SiInstagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Col 2 – Quick Links */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="space-y-0.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="block py-1 text-sm text-gray-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 – Technologies */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Technologies
            </h4>
            <ul className="space-y-0.5">
              {technologies.map((tech) => (
                <li key={tech}>
                  <span className="block py-1 text-sm text-gray-400">
                    {tech}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 – Newsletter */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Stay Updated
            </h4>
            <p className="mb-4 text-sm text-gray-400">
              Get notified about new projects and articles.
            </p>

            <form onSubmit={handleSubscribe} className="flex">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                required
                className="flex-1 rounded-l-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-white outline-none placeholder:text-gray-500 focus:border-blue-500"
              />
              <button
                type="submit"
                className="rounded-r-lg bg-gradient-to-r from-blue-500 to-purple-500 px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
              >
                Subscribe
              </button>
            </form>

            {submitted && (
              <p className="mt-2 text-xs text-emerald-400">
                Thanks for subscribing! 🎉
              </p>
            )}
          </div>
        </div>

        {/* ─── Bottom bar ────────────────────────────────── */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.05] pt-8 sm:flex-row">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} {personalInfo.name}. All rights
            reserved.
          </p>
          <p className="text-sm text-gray-500">
            Built with ❤️ using Next.js &amp; React
          </p>
        </div>
      </div>
    </footer>
  );
}
