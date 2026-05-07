import { Reveal } from "./Reveal";

const services = [
  ["Posicionamento Estratégico", "Arquitetura de marca aplicada à autoridade jurídica."],
  ["Branding Premium", "Identidade que comunica antes do discurso."],
  ["Autoridade Digital", "Construção sistemática de reputação digital."],
  ["Presença de Marca", "Consistência editorial em todos os pontos de contato."],
  ["Aquisição Estratégica", "Atração qualificada do cliente premium correto."],
  ["Estrutura de Percepção", "Engenharia silenciosa do que se sente sobre você."],
  ["Conteúdo de Autoridade", "Narrativa que sustenta o valor cobrado."],
  ["Mercado Americano", "Tradução cultural e estratégica para os EUA."],
];

export function Practice() {
  return (
    <section id="practice" className="relative py-40 md:py-56 px-6 md:px-14 grain">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-10">— 02  /  Prática</div>
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.6rem)] leading-[1.05] font-light max-w-3xl text-balance">
            O que a Valora opera <span className="italic text-muted-foreground/80">silenciosamente</span> por trás de cada marca.
          </h2>
        </Reveal>

        <div className="mt-28 divide-y divide-foreground/10 border-t border-foreground/10">
          {services.map(([title, desc], i) => (
            <Reveal key={title} delay={i * 0.04}>
              <a
                href="#diagnostic"
                className="group grid grid-cols-12 gap-6 py-10 md:py-14 items-baseline transition-colors duration-700 hover:bg-foreground/[0.02] -mx-4 px-4"
              >
                <span className="col-span-2 md:col-span-1 font-display text-xs text-muted-foreground tracking-widest pt-2">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="col-span-10 md:col-span-7 font-display text-[clamp(1.6rem,3.4vw,2.8rem)] leading-[1.1] font-light tracking-tight">
                  <span className="inline-block transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-3">
                    {title}
                  </span>
                </h3>
                <p className="col-span-12 md:col-span-3 text-[13px] text-muted-foreground leading-relaxed font-light md:pt-3">
                  {desc}
                </p>
                <span className="col-span-12 md:col-span-1 md:text-right text-foreground/30 group-hover:text-foreground transition-all duration-700 md:pt-3">
                  →
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
