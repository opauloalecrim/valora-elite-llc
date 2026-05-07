import { motion } from "framer-motion";
import { ValoraMark } from "./Mark";

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen w-full overflow-hidden grain vignette flex flex-col items-center justify-center px-6"
    >
      {/* faint grid lines */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--valora-bone) 1px, transparent 1px), linear-gradient(to bottom, var(--valora-bone) 1px, transparent 1px)",
          backgroundSize: "120px 120px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />
      {/* soft halo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] rounded-full blur-3xl opacity-30 pointer-events-none"
        style={{ background: "radial-gradient(circle, var(--valora-deep) 0%, transparent 70%)" }} />

      <div className="relative z-10 max-w-[1100px] text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <ValoraMark size={56} className="text-foreground/95" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 0.6 }}
          className="mt-8 text-[10px] tracking-[0.4em] uppercase text-muted-foreground"
        >
          Valora Company  ·  Estúdio Estratégico Privado
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.8, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-display mt-10 text-[clamp(2.4rem,6vw,5.5rem)] leading-[1.02] font-light text-balance"
        >
          Sua autoridade é percebida<br />
          <span className="italic font-extralight text-muted-foreground/90">antes mesmo</span> da primeira reunião.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 1.6 }}
          className="mt-10 max-w-xl text-[15px] leading-relaxed text-muted-foreground font-light text-balance"
        >
          Posicionamos advocacias brasileiras nos Estados Unidos através de
          branding estratégico, presença digital e percepção premium.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 2 }}
          className="mt-14"
        >
          <a
            href="#diagnostic"
            className="group relative inline-flex items-center gap-4 px-10 py-5 border border-foreground/25 hover:border-foreground/80 transition-all duration-700 overflow-hidden"
          >
            <span className="absolute inset-0 bg-foreground translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]" />
            <span className="relative text-[11px] tracking-[0.3em] uppercase group-hover:text-background transition-colors duration-700">
              Solicitar Diagnóstico
            </span>
            <span className="relative text-foreground group-hover:text-background transition-colors duration-700">→</span>
          </a>
        </motion.div>
      </div>

      {/* scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.6, duration: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="text-[9px] tracking-[0.4em] uppercase text-muted-foreground/70">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
          className="w-px h-10 bg-foreground/40"
        />
      </motion.div>
    </section>
  );
}
