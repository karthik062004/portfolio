"use client";

import React, { useRef, useState } from "react";

interface Card3DProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export default function Card3D({ children, className, ...props }: Card3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [spot, setSpot] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;

    const mouseX = relX - width / 2;
    const mouseY = relY - height / 2;

    const maxRotate = 4;
    const rX = -(mouseY / (height / 2)) * maxRotate;
    const rY = (mouseX / (width / 2)) * maxRotate;

    setRotateX(rX);
    setRotateY(rY);
    setSpot({
      x: (relX / width) * 100,
      y: (relY / height) * 100,
      opacity: 1,
    });
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setSpot((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative transition-transform duration-200 ease-out ${className || ""}`}
      style={{
        transform: `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transformStyle: "preserve-3d",
      }}
      {...props}
    >
      {/* Crisp mouse-following surface sheen */}
      <div
        className="pointer-events-none absolute inset-0 rounded-xl transition-opacity duration-300 z-10"
        style={{
          opacity: spot.opacity,
          background: `radial-gradient(320px circle at ${spot.x}% ${spot.y}%, rgba(0, 229, 255, 0.08), transparent 70%)`,
        }}
      />
      <div className="h-full" style={{ transform: "translateZ(6px)", transformStyle: "preserve-3d" }}>
        {children}
      </div>
    </div>
  );
}
