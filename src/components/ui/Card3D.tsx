"use client";

import React, { useRef, useState } from "react";

interface Card3DProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export default function Card3D({ children, className, ...props }: Card3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0, active: false });
  const [spot, setSpot] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    // Keep text completely flat and sharp while dragging / selecting text
    if (e.buttons !== 0) {
      if (tilt.active) setTilt({ x: 0, y: 0, active: false });
      return;
    }

    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;

    const mouseX = relX - rect.width / 2;
    const mouseY = relY - rect.height / 2;

    const maxRotate = 3.5;
    const rX = Number((-(mouseY / (rect.height / 2)) * maxRotate).toFixed(2));
    const rY = Number(((mouseX / (rect.width / 2)) * maxRotate).toFixed(2));

    setTilt({ x: rX, y: rY, active: true });
    setSpot({
      x: (relX / rect.width) * 100,
      y: (relY / rect.height) * 100,
      opacity: 1,
    });
  };

  const handleMouseDown = () => {
    setTilt({ x: 0, y: 0, active: false });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0, active: false });
    setSpot((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseDown={handleMouseDown}
      onMouseLeave={handleMouseLeave}
      className={`relative transition-transform duration-200 ease-out ${className || ""}`}
      style={{
        transform: tilt.active
          ? `perspective(1800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`
          : undefined,
        backfaceVisibility: "hidden",
      }}
      {...props}
    >
      {/* Crisp mouse-following surface sheen */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300 z-10"
        style={{
          opacity: spot.opacity,
          background: `radial-gradient(280px circle at ${spot.x}% ${spot.y}%, rgba(0, 229, 255, 0.07), transparent 70%)`,
        }}
      />
      <div className="h-full">{children}</div>
    </div>
  );
}
