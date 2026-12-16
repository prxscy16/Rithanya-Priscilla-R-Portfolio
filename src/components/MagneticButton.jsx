import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * MagneticButton renders a button or anchor with subtle cursor-attracted
 * spring physics on pointer-capable devices.
 */
export default function MagneticButton({
  children,
  href,
  onClick,
  className = '',
  strength = 0.28,
  target,
  rel,
  type = 'button',
  ariaLabel,
  disabled = false,
}) {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (disabled || !ref.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = (e.clientX - (left + width / 2)) * strength;
    const y = (e.clientY - (top + height / 2)) * strength;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const motionProps = {
    ref,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    animate: { x: position.x, y: position.y },
    transition: { type: 'spring', stiffness: 260, damping: 18, mass: 0.4 },
    whileTap: disabled ? undefined : { scale: 0.97 },
    className,
    'aria-label': ariaLabel,
  };

  if (href) {
    return (
      <motion.a href={href} target={target} rel={rel} {...motionProps}>
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button type={type} onClick={onClick} disabled={disabled} {...motionProps}>
      {children}
    </motion.button>
  );
}
