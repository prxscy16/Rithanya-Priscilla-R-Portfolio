import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Desktop-only editorial cursor with spring-trailing outer ring and inner dot.
 * Automatically stays inactive on touch/coarse pointer devices.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, { stiffness: 280, damping: 24, mass: 0.45 });
  const ringY = useSpring(cursorY, { stiffness: 280, damping: 24, mass: 0.45 });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
    const updateEnabled = () => setEnabled(mediaQuery.matches);
    updateEnabled();
    mediaQuery.addEventListener('change', updateEnabled);
    return () => mediaQuery.removeEventListener('change', updateEnabled);
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove('custom-cursor-active');
      return;
    }

    document.body.classList.add('custom-cursor-active');

    const move = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const handleOver = (e) => {
      const target = e.target.closest(
        'a, button, input, textarea, [role="button"], [data-cursor="pointer"]'
      );
      setHovered(Boolean(target));
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('mousemove', move, { passive: true });
    document.addEventListener('mouseover', handleOver, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [enabled, cursorX, cursorY, visible]);

  if (!enabled || !visible) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: hovered ? 1.65 : 1,
          borderColor: hovered ? 'rgba(163, 75, 104, 0.9)' : 'rgba(163, 75, 104, 0.5)',
          backgroundColor: hovered ? 'rgba(232, 207, 207, 0.14)' : 'rgba(232, 207, 207, 0)',
        }}
        transition={{ duration: 0.18 }}
        className="pointer-events-none fixed left-0 top-0 z-[95] -ml-4 -mt-4 h-8 w-8 rounded-full border mix-blend-difference"
      />
      <motion.div
        aria-hidden="true"
        style={{ x: cursorX, y: cursorY }}
        animate={{ scale: hovered ? 0.5 : 1 }}
        transition={{ duration: 0.15 }}
        className="pointer-events-none fixed left-0 top-0 z-[96] -ml-1 -mt-1 h-2 w-2 rounded-full bg-[#E8CFCF] mix-blend-difference"
      />
    </>
  );
}
