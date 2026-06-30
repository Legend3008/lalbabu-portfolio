"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { blogPosts } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { cn } from "@/lib/utils";

const categories = [
  "All",
  "AI",
  "System Design",
  "Programming",
  "Startups",
  "Entrepreneurship",
  "Productivity",
];

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPosts =
    selectedCategory === "All"
      ? blogPosts
      : blogPosts.filter((post) => post.category === selectedCategory);

  return (
    <section id="blog" className="py-20 md:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeading
        title="Blog & Insights"
        subtitle="Thoughts on technology, AI, and building things"
      />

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
          {filteredPosts.map((post) => (
            <motion.div
              key={post.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <GlassCard className="overflow-hidden h-full flex flex-col group cursor-pointer">
                <div
                  className={cn(
                    "h-32 rounded-t-xl relative transition-transform duration-500 group-hover:scale-105 bg-gradient-to-br",
                    post.gradient
                  )}
                >
                  <span className="absolute top-3 left-3 text-xs px-2 py-1 rounded-full bg-black/50 backdrop-blur text-white border border-white/10">
                    {post.category}
                  </span>
                </div>
                
                <div className="p-6 flex flex-col flex-grow relative z-10 bg-black/20 backdrop-blur-md">
                  <h3 className="text-lg font-semibold text-white line-clamp-2 mb-2 group-hover:text-blue-400 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm text-gray-400 line-clamp-3 mb-6 flex-grow">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                    <span className="text-xs text-gray-500 font-medium">
                      {post.readTime} · {new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                    <span className="text-sm text-blue-400 font-medium group-hover:translate-x-1 transition-transform">
                      Read More →
                    </span>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
