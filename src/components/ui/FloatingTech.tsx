"use client";

import { motion } from "framer-motion";
import {
  Terminal,
  Cpu,
  ShieldAlert,
  Braces,
  Binary,
  Code,
} from "lucide-react";

export default function FloatingTech() {
  const icons = [
    { icon: Terminal, delay: 0, x: "10%", y: "20%", size: "w-12 h-12", color: "text-neon-green" },
    { icon: Braces, delay: 1.5, x: "75%", y: "15%", size: "w-16 h-16", color: "text-electric-blue" },
    { icon: ShieldAlert, delay: 3, x: "85%", y: "60%", size: "w-14 h-14", color: "text-purple" },
    { icon: Cpu, delay: 0.8, x: "15%", y: "70%", size: "w-14 h-14", color: "text-electric-blue" },
    { icon: Binary, delay: 2.2, x: "48%", y: "78%", size: "w-10 h-10", color: "text-neon-green" },
    { icon: Code, delay: 1.8, x: "45%", y: "12%", size: "w-12 h-12", color: "text-purple" },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10 select-none">
      {icons.map((item, index) => {
        const Icon = item.icon;
        return (
          <motion.div
            key={index}
            className={`absolute ${item.size} ${item.color} opacity-20`}
            style={{
              left: item.x,
              top: item.y,
            }}
            animate={{
              y: [0, -15, 0],
              rotate: [0, 10, -10, 0],
              scale: [1, 1.05, 0.95, 1],
            }}
            transition={{
              duration: 6 + index,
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
