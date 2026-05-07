import { Reveal } from "./Reveal";

const lines = [
  "Autoridade gera confiança.",
  "Confiança reduz objeções.",
  "Posicionamento aumenta percepção de valor.",
  "Advogados premium não competem por preço.",
];

export function Difference() {
  return (
    <section id="essence" className="relative py-40 md:py-64 px-6 md:px-14 grain overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <div className="text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-12">— 03  /  Diferencial</div>
          <h2 className="font-display text-[clamp(2.2rem,5.2vw,4.4rem)] leading-[1.05] font-light text-balance">
            Percepção premium muda o <span className="italic text-muted-foreground/80">tipo de cliente</span> que chega até você.
          </h2>
        </Reveal>

        <div className="mt-32 space-y-20 md:space-y-28">
          {lines.map((line, i) => (
            <Reveal key={line} delay={0.1} y={40} duration={1.4}>
              <p
                className="font-display text-[clamp(1.6rem,3.6vw,3rem)] leading-[1.1] font-extralight text-balance max-w-3xl"
                style={{ marginLeft: `${(i % 2) * 12}%` }}
              >
                <span className="text-muted-foreground/40 mr-4 text-[0.6em] align-middle">0{i + 1}</span>
                {line}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
