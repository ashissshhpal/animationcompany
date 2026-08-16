import { motion } from "framer-motion";

/**
 * Animated gradient + floating glass shapes used behind hero sections.
 */
export function Aurora({ dense = false }: { dense?: boolean }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -left-[15%] top-[-20%] h-[65vh] w-[65vh] animate-aurora rounded-full bg-primary/12 blur-[130px]" />
      <div className="absolute right-[-10%] top-[10%] h-[55vh] w-[55vh] animate-aurora rounded-full bg-primary/10 blur-[140px] [animation-delay:-8s]" />
      {dense && (
        <div className="absolute bottom-[-25%] left-[30%] h-[60vh] w-[60vh] animate-aurora rounded-full bg-primary/8 blur-[140px] [animation-delay:-14s]" />
      )}
    </div>
  );
}

export function FloatingShapes() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="glass absolute left-[8%] top-[22%] h-24 w-24 rounded-3xl animate-float-slow"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.6 }}
      />
      <motion.div
        className="glass absolute right-[10%] top-[32%] h-16 w-16 rounded-full animate-float-slow [animation-delay:-3s]"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.8 }}
      />
      <motion.div
        className="glass absolute bottom-[16%] right-[22%] h-28 w-20 rounded-[2rem] animate-float-slow [animation-delay:-6s]"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 1 }}
      />
    </div>
  );
}
