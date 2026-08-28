import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

// Scroll progress bar fixed at top of page
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  return <motion.div className="scroll-progress" style={{ scaleX }} />;
}

// Parallax wrapper: children drift vertically as you scroll past
export function Parallax({ children, speed = 0.2, className = '' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [`${speed * 100}%`, `${-speed * 100}%`]);
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

// Reveal on scroll into view
export function Reveal({ children, delay = 0, y = 40, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

// 3D card that rotates in from below as it enters the viewport
export function Reveal3D({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      className={className}
      style={{ perspective: 1000 }}
      initial={{ opacity: 0, rotateX: -18, y: 60 }}
      whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

// Section heading with chapter label for the story flow
export function ChapterHeading({ chapter, title, subtitle, dark = false }) {
  return (
    <Reveal className="text-center mb-16">
      <span className={`chapter-label ${dark ? '!bg-purple-500/15 !text-purple-300 !border-purple-400/30' : ''}`}>
        {chapter}
      </span>
      <h2 className={`font-display text-3xl md:text-5xl font-bold mt-6 mb-4 text-hero ${dark ? 'text-white' : 'text-ink-900'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg md:text-xl max-w-2xl mx-auto ${dark ? 'text-purple-200/80' : 'text-ink-500'}`}>
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}

// Mouse-tilt 3D card (disabled on touch devices to avoid jank)
export function TiltCard({ children, className = '', max = 10 }) {
  const ref = useRef(null);
  const enabled = useRef(
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches
  );
  const handleMove = (e) => {
    if (!enabled.current) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `rotateY(${px * max}deg) rotateX(${-py * max}deg) translateZ(8px)`;
  };
  const handleLeave = () => {
    if (ref.current) ref.current.style.transform = 'rotateY(0deg) rotateX(0deg) translateZ(0)';
  };
  return (
    <div className="scene-3d">
      <div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className={`card-3d ${className}`}
      >
        {children}
      </div>
    </div>
  );
}