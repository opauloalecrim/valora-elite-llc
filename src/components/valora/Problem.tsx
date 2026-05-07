import { Reveal } from "./Reveal";

const ghosts = ["Autoridade", "Presença", "Percepção", "Posicionamento"];

export function Problem() {
  return (
    <section className="relative py-40 md:py-56 px-6 md:px-14 overflow-hidden grain">
      {/* background ghost words */}
      <div className="absolute inset-0 flex flex-col justify-center pointer-events-none select-none">
        {ghosts.map((w, i) => (
          <div
            key={w}
            className="font-display whitespace-nowrap text-[18vw] leading-[0.9] font-light text-foreground/[0.025] tracking-tighter"
            style={{ transform: `translateX(${i % 2 === 0 ? "-5%" : "5%"})` }}
          >
            {w}
          </div>
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto grid md:grid-cols-12 gap-16 md:gap-24 items-start">
        <Reveal className="md:col-span-7">
          <div className="text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-10">— 01  /  Diagnóstico</div>
          <h2 className="font-display text-[clamp(2.4rem,6vw,5rem)] leading-[1.02] font-light text-balance">
            A maioria das advocacias <span className="italic text-muted-foreground/80">parecem iguais</span> online.
          </h2>
        </Reveal>

        <Reveal delay={0.2} className="md:col-span-5 md:pt-10">
          <p className="text-[15px] leading-[1.9] text-muted-foreground font-light max-w-md">
            Mesmo discurso. Mesmo posicionamento. Mesma percepção.
          </p>
          <div className="my-10 h-px w-16 bg-foreground/30" />
          <p className="text-[15px] leading-[1.9] text-foreground/85 font-light max-w-md">
            Em um mercado saturado, autoridade visual e posicionamento estratégico
            deixam de ser estética. Se tornam vantagem competitiva.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
