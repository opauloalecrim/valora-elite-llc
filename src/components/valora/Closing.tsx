import { ValoraMark } from "./Mark";
import { Reveal } from "./Reveal";

export function Closing() {
  return (
    <footer className="relative py-32 md:py-44 px-6 md:px-14 grain border-t border-foreground/10 vignette">
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
        <Reveal>
          <ValoraMark size={44} className="text-foreground/95" />
          <div className="font-display text-3xl md:text-4xl font-light tracking-[0.3em] uppercase mt-8">
            Valora Company
          </div>
          <p className="mt-6 text-[13px] text-muted-foreground font-light max-w-md">
            Branding estratégico para advocacias brasileiras nos Estados Unidos.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-16 flex items-center gap-10 text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors duration-500">Instagram</a>
            <span className="w-1 h-1 rounded-full bg-foreground/30" />
            <a href="#" className="hover:text-foreground transition-colors duration-500">WhatsApp</a>
            <span className="w-1 h-1 rounded-full bg-foreground/30" />
            <a href="mailto:contato@valoracompany.com" className="hover:text-foreground transition-colors duration-500">Email</a>
          </div>
        </Reveal>
      </div>

      <div className="mt-24 flex justify-between items-center text-[10px] tracking-[0.3em] uppercase text-muted-foreground/60 max-w-7xl mx-auto">
        <span>© 2026 Valora Company</span>
        <span>NY · Miami · São Paulo</span>
      </div>
    </footer>
  );
}
