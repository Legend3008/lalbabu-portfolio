"use client";

import { techStackOrbit } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  SiReact,
  SiPython,
  SiTypescript,
  SiNodedotjs,
  SiNextdotjs,
  SiTensorflow,
  SiMongodb,
  SiDocker,
  SiPostgresql,

  SiTailwindcss,
  SiRedis,
  SiGraphql,
  SiPytorch,
  SiKubernetes,
  SiGit,
  SiFigma,
  SiFirebase,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";

const iconMap: Record<string, React.ElementType> = {
  SiReact,
  SiPython,
  SiTypescript,
  SiNodedotjs,
  SiNextdotjs,
  SiTensorflow,
  SiMongodb,
  SiDocker,
  SiPostgresql,
  SiAmazonwebservices: FaAws,
  SiTailwindcss,
  SiRedis,
  SiGraphql,
  SiPytorch,
  SiKubernetes,
  SiGit,
  SiFigma,
  SiFirebase,
};

export default function TechStack() {
  return (
    <section id="techstack" className="py-20 md:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeading title="Technology Stack" subtitle="My engineering toolkit" />

      <div className="mt-16 relative w-full max-w-[600px] aspect-square mx-auto flex items-center justify-center">
        {/* Hub */}
        <div className="absolute z-10 w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
          <span className="text-xl font-bold text-white">LY</span>
        </div>

        {/* Orbit Rings */}
        {techStackOrbit.rings.map((ring, ringIdx) => {
          const radius = [100, 175, 250][ringIdx]; // Radii for the rings (200, 350, 500 diameters)
          const itemsCount = ring.items.length;

          return (
            <div
              key={ringIdx}
              className="absolute rounded-full border border-white/[0.06] orbit-ring"
              style={{
                width: radius * 2,
                height: radius * 2,
                animationDuration: `${ring.speed}s`,
              }}
            >
              {ring.items.map((item, itemIdx) => {
                const angle = (360 / itemsCount) * itemIdx;
                const IconComp = iconMap[item.icon];
                
                // Position calculations relative to the ring's top-left corner
                // Circle equation: x = r + r * cos(theta), y = r + r * sin(theta)
                const radian = (angle * Math.PI) / 180;
                const x = radius + radius * Math.cos(radian);
                const y = radius + radius * Math.sin(radian);

                return (
                  <div
                    key={item.name}
                    className="absolute group"
                    style={{
                      left: `${x}px`,
                      top: `${y}px`,
                      transform: "translate(-50%, -50%)",
                    }}
                  >
                    <div
                      className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:border-blue-500/50 orbit-item"
                      style={{ animationDuration: `${ring.speed}s` }}
                    >
                      {IconComp && (
                        <IconComp
                          className="w-5 h-5 md:w-6 md:h-6"
                          style={{ color: item.color }}
                        />
                      )}
                      
                      {/* Tooltip */}
                      <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-black/80 backdrop-blur-md text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                        {item.name}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </section>
  );
}
