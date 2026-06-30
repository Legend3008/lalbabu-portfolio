"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects, type Project } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import ProjectModal from "@/components/ui/ProjectModal";
import { SiGithub } from "react-icons/si";
import { HiArrowTopRightOnSquare } from "react-icons/hi2";
import { cn } from "@/lib/utils";

const categories = ["All", "Full Stack", "AI/ML", "DevOps"];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <section id="projects" className="py-20 md:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeading title="Featured Projects" subtitle="Things I've built" />

      <div className="mt-12 flex flex-wrap justify-center gap-3">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={cn(
              "px-4 py-2 rounded-xl border text-sm font-medium transition-all",
              selectedCategory === category
                ? "bg-white/10 text-white border-blue-500/50"
                : "text-gray-400 border-white/10 hover:text-white"
            )}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="wait">
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <GlassCard
                hover={true}
                className="cursor-pointer overflow-hidden h-full flex flex-col"
              >
                <div
                  className={cn(
                    "h-48 flex items-end p-6 bg-gradient-to-br",
                    project.gradient
                  )}
                >
                  <h3
                    className="text-2xl font-bold text-white"
                    style={{ textShadow: "0 2px 4px rgba(0,0,0,0.5)" }}
                  >
                    {project.title}
                  </h3>
                </div>

                <div className="p-6 flex-grow flex flex-col">
                  <p className="text-blue-400 text-sm mb-2">{project.tagline}</p>
                  <p className="text-gray-400 text-sm line-clamp-2 mb-4">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.techStack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-xs rounded-full bg-white/5 text-gray-300 border border-white/5"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 3 && (
                      <span className="px-2 py-1 text-xs rounded-full bg-white/5 text-gray-300 border border-white/5">
                        +{project.techStack.length - 3}
                      </span>
                    )}
                  </div>
                  
                  <div className="mt-auto">
                    <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-full inline-block">
                      {project.metrics}
                    </span>
                  </div>
                </div>

                <div className="px-6 pb-6 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-white transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <SiGithub className="w-5 h-5" />
                    </a>
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-white transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <HiArrowTopRightOnSquare className="w-5 h-5" />
                    </a>
                  </div>
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="text-blue-400 hover:text-blue-300 text-sm font-medium"
                  >
                    Case Study →
                  </button>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            isOpen={!!selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
