"use client";

import { useState } from "react";
import { personalInfo } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";
import {
  HiEnvelope,
  HiPhone,
  HiMapPin,
  HiPaperAirplane,
} from "react-icons/hi2";
import { SiGithub, SiX, SiInstagram } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send an API request
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 5000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="py-20 md:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeading title="Get In Touch" subtitle="Let's build something amazing together" />

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Form */}
        <GlassCard className="p-6 md:p-8">
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label htmlFor="name" className="text-sm font-medium text-gray-300 mb-2 block">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all text-sm"
                placeholder="John Doe"
              />
            </div>
            
            <div className="mb-4">
              <label htmlFor="email" className="text-sm font-medium text-gray-300 mb-2 block">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all text-sm"
                placeholder="john@example.com"
              />
            </div>
            
            <div className="mb-4">
              <label htmlFor="subject" className="text-sm font-medium text-gray-300 mb-2 block">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all text-sm"
                placeholder="Project Inquiry"
              />
            </div>
            
            <div className="mb-6">
              <label htmlFor="message" className="text-sm font-medium text-gray-300 mb-2 block">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={formData.message}
                onChange={handleChange}
                className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all text-sm resize-none custom-scrollbar"
                placeholder="Tell me about your project..."
              />
            </div>
            
            <Button variant="primary" className="w-full justify-center">
              <HiPaperAirplane className="w-5 h-5" />
              Send Message
            </Button>
            
            {isSubmitted && (
              <div className="mt-4 text-emerald-400 text-center text-sm">
                Message sent! I'll get back to you soon.
              </div>
            )}
          </form>
        </GlassCard>

        {/* Contact Info */}
        <div className="space-y-4">
          <GlassCard className="p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center flex-shrink-0">
              <HiEnvelope className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Email</p>
              <p className="text-white font-medium">{personalInfo.email}</p>
            </div>
          </GlassCard>
          
          <GlassCard className="p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center flex-shrink-0">
              <HiPhone className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Phone</p>
              <p className="text-white font-medium">{personalInfo.phone}</p>
            </div>
          </GlassCard>
          
          <GlassCard className="p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center flex-shrink-0">
              <HiMapPin className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Location</p>
              <p className="text-white font-medium">{personalInfo.location}</p>
            </div>
          </GlassCard>

          <div className="flex gap-3">
            {[
              { icon: SiGithub, url: personalInfo.social.github, label: "GitHub" },
              { icon: FaLinkedin, url: personalInfo.social.linkedin, label: "LinkedIn" },
              { icon: SiX, url: personalInfo.social.twitter, label: "X / Twitter" },
              { icon: SiInstagram, url: personalInfo.social.instagram, label: "Instagram" },
            ].map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <GlassCard className="p-4 flex flex-col items-center justify-center gap-2 hover:border-blue-500/30 transition-all h-full group">
                  <social.icon className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                  <span className="text-[10px] text-gray-500 uppercase tracking-wider">
                    {social.label}
                  </span>
                </GlassCard>
              </a>
            ))}
          </div>

          <GlassCard className="p-6 h-48 relative overflow-hidden flex flex-col items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 pointer-events-none" />
            <div className="relative z-10 flex flex-col items-center">
              <HiMapPin className="w-8 h-8 text-blue-400 mb-2" />
              <p className="text-white font-medium">{personalInfo.location}</p>
              <p className="text-xs text-gray-400 mt-1">Available for remote work worldwide</p>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
