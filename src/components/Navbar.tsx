import { motion } from "motion/react";
import { Button } from "./ui/Button";

export const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 h-20 px-8 backdrop-blur-xl border-b border-white/10 bg-black/30 flex items-center justify-between"
    >
      <div className="flex items-center gap-3">
        <div className="font-sans font-black text-2xl tracking-tighter immersive-gradient-text uppercase">
          IA360 / TALLER
        </div>
      </div>

      <div className="text-xs font-bold border border-immersive-accent px-4 py-2 rounded text-immersive-accent uppercase tracking-[0.2em]">
        16 MAYO • CUENCA
      </div>
    </motion.nav>
  );
};
