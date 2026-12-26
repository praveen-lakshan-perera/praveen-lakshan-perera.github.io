import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CursorGlow() {
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);

  const springX = useSpring(x, { stiffness: 120, damping: 26, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 120, damping: 26, mass: 0.4 });

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)');
    if (!media.matches) return;

    const handleMove = (e: MouseEvent) => {
      x.set(e.clientX - 180);
      y.set(e.clientY - 180);
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: springX, y: springY }}
      className="pointer-events-none fixed left-0 top-0 -z-10 hidden h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.12),transparent_70%)] dark:bg-[radial-gradient(circle,rgba(212,175,55,0.10),transparent_70%)] md:block"
    />
  );
}
