import { useRef, useEffect } from "react";
import { motion, useAnimationFrame } from "framer-motion";

// Floating particle dots in background
export function ParticleBackground() {
  const particles = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    color: i % 3 === 0 ? "#4ade80" : i % 3 === 1 ? "#3b82f6" : "#22c55e",
    duration: Math.random() * 15 + 10,
    delay: Math.random() * 5,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full blur-sm"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 15, -10, 0],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

// Section reveal wrapper
export function RevealSection({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Section label component
export function SectionLabel({ text }) {
  return (
    <span className="inline-block text-xs tracking-[0.25em] uppercase font-bold text-[#4ade80] mb-3 font-['Chivo']">
      {text}
    </span>
  );
}

// NEX text logo for inline use
export function NexRydeLogo({ size = "text-xl" }) {
  return (
    <span className={`font-black font-['Unbounded'] ${size}`}>
      <span className="text-white">NEX</span>
      <span className="text-[#4ade80]" style={{ textShadow: "0 0 12px rgba(74,222,128,0.7)" }}>RYDE</span>
    </span>
  );
}
