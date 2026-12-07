import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

interface ButtonProps {
  children: React.ReactNode;
  to?: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'text';
  size?: 'small' | 'default' | 'large';
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  glow?: boolean;
  magnetic?: boolean;
}

const MAGNETIC_SPRING = { stiffness: 320, damping: 24, mass: 0.5 } as const;

const Button: React.FC<ButtonProps> = ({ 
  children, 
  to, 
  variant = 'primary', 
  size = 'default',
  className = '', 
  onClick,
  type = 'button',
  glow,
  magnetic = false,
}) => {
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, MAGNETIC_SPRING);
  const y = useSpring(rawY, MAGNETIC_SPRING);

  const handlePointerMove = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (!magnetic || shouldReduceMotion || e.pointerType !== 'mouse' || !wrapperRef.current) {
      return;
    }
    const rect = wrapperRef.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    rawX.set(Math.max(-5, Math.min(5, offsetX * 0.14)));
    rawY.set(Math.max(-3.5, Math.min(3.5, offsetY * 0.18)));
  };

  const resetPull = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const baseStyles = "group inline-flex items-center justify-center font-medium transition-[transform,box-shadow,background-color,border-color,color] duration-200 ease-out active:scale-[0.98] md:hover:-translate-y-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-primary focus-visible:ring-offset-2";
  
  const sizeStyles = {
    small: "px-4 py-2 text-sm rounded-md", 
    default: "px-8 py-3 text-base rounded-md",
    large: "px-10 py-4 text-lg md:text-xl rounded-md tracking-wide", 
  };

  const isGlowActive = glow !== undefined ? glow : variant === 'primary';
  const glowClass = isGlowActive ? "cta-ambient-glow" : "";

  const variants = {
    primary: "border border-transparent text-white bg-sage-primary hover:bg-sage-primary-hover shadow-sm hover:shadow-md active:bg-sage-dark",
    secondary: "border border-sage-primary text-sage-primary bg-transparent hover:bg-sage-surface-2 hover:shadow-xs active:bg-sage-soft",
    outline: "border border-sage-border text-sage-text bg-transparent hover:border-sage-primary hover:bg-sage-surface-2 active:bg-sage-surface-2",
    text: "border-transparent text-sage-primary hover:text-sage-primary-hover px-0 rounded-none underline-offset-4 hover:underline md:hover:translate-y-0"
  };

  const widthClass = magnetic ? "w-full" : "";
  const combinedClasses = `${baseStyles} ${sizeStyles[size]} ${variants[variant]} ${glowClass} ${widthClass} ${className}`.trim();

  const element = to ? (
    <Link to={to} className={combinedClasses} onClick={onClick}>
      {children}
    </Link>
  ) : (
    <button type={type} className={combinedClasses} onClick={onClick}>
      {children}
    </button>
  );

  if (magnetic) {
    return (
      <motion.span
        ref={wrapperRef}
        style={shouldReduceMotion ? undefined : { x, y }}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetPull}
        onBlur={resetPull}
        className="inline-flex"
      >
        {element}
      </motion.span>
    );
  }

  return element;
};

export default Button;
