"use client";

import { motion } from "framer-motion";
import { Terminal, Cpu, ShieldAlert, Braces, Binary, Code } from "lucide-react";

export default function FloatingTech() {
  const icons = [
    { icon: Terminal, delay: 0, x: "8%", y: "18%", size: "w-10 h-10", color: "text-neon-green" },
    { icon: Braces, delay: 1.5, x: "84%", y: "14%", size: "w-12 h-12", color: "text-electric-blue" },
    { icon: ShieldAlert, delay: 3, x: "88%", y: "58%", size: "w-11 h-11", color: "text-purple" },
    { icon: Cpu, delay: 0.8, x: "10%", y: "72%", size: "w-11 h-11", color: "text-electric-blue" },
    { icon: Binary, delay: 2.2, x: "50%", y: "82%", size: "w-9 h-9", color: "text-neon-green" },
    { icon: Code, delay: 1.8, x: "46%", y: "10%", size: "w-10 h-10", color: "text-purple" },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10 select-none">
      {icons.map((item, index) => {
        const Icon = item.icon;
        return (
          <motion.div
            key={index}
            className={`absolute ${item.size} ${item.color} opacity-[0.06]`}
            style={{
              left: item.x,
              top: item.y,
            }}
            animate={{
              y: [0, -12, 0],
              rotate: [0, 6, -6, 0],
            }}
            transition={{
              duration: 7 + index,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
              delay: item.delay,
            }}
          >
            <Icon className="w-full h-full" />
          </motion.div>
        );
      })}
    </div>
  );
}
