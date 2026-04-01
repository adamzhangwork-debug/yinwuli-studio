"use client";

import { useEffect, useState } from "react";

export default function FogEffect() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      {/* Mouse-following glow — light lavender */}
      <div
        className="mouse-glow hidden md:block"
        style={{ left: mousePos.x, top: mousePos.y }}
      />

      {/* Fog particles — soft lavender & amber on cream */}
      <div className="fog-particle fog-particle-1" style={{ top: "10%", left: "5%" }} />
      <div className="fog-particle fog-particle-2" style={{ top: "60%", right: "10%" }} />
      <div className="fog-particle fog-particle-3" style={{ top: "30%", left: "60%" }} />
    </>
  );
}
