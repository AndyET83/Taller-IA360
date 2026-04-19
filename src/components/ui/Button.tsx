import { motion } from "motion/react";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'ghost' | 'gradient' | 'link';
  className?: string;
  onClick?: () => void;
}

export const Button = ({ children, variant = 'primary', className = '', onClick }: ButtonProps) => {
  const baseStyles = "font-sans font-bold text-base cursor-pointer inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl transition-all duration-300 h-auto text-center";
  
  const variants = {
    primary: "immersive-accent-btn",
    ghost: "bg-white/5 text-white/70 border border-white/10 hover:bg-white/10 hover:text-white",
    gradient: "immersive-accent-btn",
    link: "bg-transparent text-[var(--accent)] p-0 hover:opacity-80 border-none underline-offset-4 hover:underline"
  };

  return (
    <motion.button
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
};
