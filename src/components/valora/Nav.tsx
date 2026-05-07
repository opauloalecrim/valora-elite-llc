import { motion } from "framer-motion";
import { ValoraMark } from "./Mark";

export function Nav() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-8 md:px-14 py-6 flex items-center justify-between"
    >
      <a href="#top" className="flex items-center gap-3 text-foreground backdrop-blur-md bg-background/30 px-5 py-2 rounded-full border border-foreground/10">
        <ValoraMark size={22} />
        <span className="font-display text-[13px] tracking-[0.2em] uppercase">Valora</span>
      </a>
      <nav className="hidden md:flex items-center gap-10 text-[11px] tracking-[0.22em] uppercase text-foreground/70 backdrop-blur-md bg-background/30 px-6 py-2 rounded-full border border-foreground/5">
        <a href="#essence" className="hover:text-foreground transition-colors duration-500">Essência</a>
        <a href="#practice" className="hover:text-foreground transition-colors duration-500">Prática</a>
        <a href="https://forms.gle/vu9oxmX65uLGqhMs5" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors duration-500">Diagnóstico</a>
      </nav>
      <a
        href="https://forms.gle/vu9oxmX65uLGqhMs5"
        target="_blank"
        rel="noopener noreferrer"
        className="text-[11px] tracking-[0.22em] uppercase text-foreground/90 hover:text-foreground backdrop-blur-md bg-background/30 px-5 py-2 rounded-full border border-foreground/10 hover:border-foreground/30 transition-all duration-500"
      >
        Aplicar
      </a>
    </motion.header>
  );
}
