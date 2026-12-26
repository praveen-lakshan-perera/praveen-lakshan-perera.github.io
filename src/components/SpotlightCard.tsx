import React, { useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  tilt?: boolean;
  maxTilt?: number;
  variant?: 'glass' | 'dark';
}

export function SpotlightCard({
  children,
  className = '',
  spotlightColor,
  tilt = true,
  maxTilt = 4,
  variant = 'glass',
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 250, damping: 24, mass: 0.6 });
  const rotateY = useSpring(rawRotateY, { stiffness: 250, damping: 24, mass: 0.6 });

  const resolvedSpotlight =
    spotlightColor ??
    (variant === 'dark' ? 'rgba(212, 175, 55, 0.16)' : 'rgba(37, 99, 235, 0.11)');

  const resolvedBorderGlow =
    variant === 'dark' ? 'rgba(242, 207, 99, 0.45)' : 'rgba(37, 99, 235, 0.38)';

  const spotlightBg = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, ${resolvedSpotlight}, transparent 72%)`;
  const borderGlowBg = useMotionTemplate`radial-gradient(240px circle at ${mouseX}px ${mouseY}px, ${resolvedBorderGlow}, transparent 70%)`;

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    mouseX.set(x);
    mouseY.set(y);

    if (tilt) {
      const px = x / rect.width - 0.5;
      const py = y / rect.height - 0.5;
      rawRotateX.set(-py * maxTilt * 2);
      rawRotateY.set(px * maxTilt * 2);
    }
  }

  function handleMouseLeave() {
    setHovered(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
  }

  const baseStyles =
    variant === 'dark'
      ? 'border border-white/[0.11] bg-white/[0.045] text-white backdrop-blur-2xl shadow-glass-dark'
      : 'border border-slate-900/[0.09] dark:border-white/[0.1] bg-white/80 dark:bg-[#081023]/80 backdrop-blur-2xl shadow-glass dark:shadow-glass-dark hover:shadow-glass-hover';

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: tilt ? rotateX : 0,
        rotateY: tilt ? rotateY : 0,
        transformPerspective: 1050,
        transformStyle: 'preserve-3d',
      }}
      className={`group relative overflow-hidden rounded-[28px] transition-shadow duration-300 ${baseStyles} ${className}`}
    >
      {/* Pointer-following luminous border edge mask */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] p-[1.25px] transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: borderGlowBg,
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />

      {/* Interior radial spotlight */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: spotlightBg,
        }}
      />

      {/* Subtle specular top hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent dark:via-white/25"
      />

      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
