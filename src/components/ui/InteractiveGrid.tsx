"use client";

import React, { useState, useEffect } from "react";

export default function InteractiveGrid() {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCoords({ x: e.clientX, y: e.clientY });
      setActive(true);
    };

    const handleMouseLeave = () => setActive(false);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full -z-20 overflow-hidden pointer-events-none">
      {/* Crisp architectural grid */}
      <div className="absolute inset-0 grid-bg opacity-45" />

      {/* Viewport cursor tracking spotlight */}
      <div
        className="absolute inset-0 transition-opacity duration-300 pointer-events-none"
        style={{
          opacity: active ? 1 : 0,
          background: `radial-gradient(520px circle at ${coords.x}px ${coords.y}px, rgba(0, 229, 255, 0.08), rgba(189, 0, 255, 0.03) 45%, transparent 75%)`,
        }}
      />
    </div>
  );
}
