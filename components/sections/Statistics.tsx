"use client";

import { motion } from "framer-motion";
import { statistics } from "@/lib/data";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { fadeInUp } from "@/lib/utils";
import {
  HiRocketLaunch,
  HiCodeBracket,
  HiFolderOpen,
  HiCommandLine,
  HiClock,
  HiPuzzlePiece,
  HiFire,
} from "react-icons/hi2";

const iconMap: Record<string, React.ElementType> = {
  HiRocketLaunch,
  HiCodeBracket,
  HiFolderOpen,
  HiCommandLine,
  HiClock,
  HiPuzzlePiece,
  HiFire,
};

export default function Statistics() {
  return (
    <section id="statistics" className="relative w-full py-16 md:py-24">
      {/* Background gradients and borders */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-cyan-500/5" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-6 md:gap-8">
          {statistics.map((stat, index) => {
            const IconComp = iconMap[stat.icon];

            return (
              <motion.div
                key={stat.label}
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-500/10 transition-colors border border-white/5">
                  {IconComp && (
                    <IconComp className="w-6 h-6 text-blue-400 group-hover:text-blue-300 transition-colors" />
                  )}
                </div>
                
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
