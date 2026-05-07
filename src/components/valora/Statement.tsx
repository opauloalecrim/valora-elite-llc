import { Reveal } from "./Reveal";

const statements = [
  "Sua presença digital fala antes de você.",
  "Posicionamento altera percepção.",
  "Percepção premium atrai clientes premium.",
  "A forma como sua advocacia é percebida define quem chega até ela.",
];

export function Statement() {
  return (
    <section className="relative py-48 md:py-64 px-6 md:px-14 grain overflow-hidden">
      <div className="max-w-6xl mx-auto space-y-40 md:space-y-56">
        {statements.map((s, i) => (
          <Reveal key={s} y={60} duration={1.6}>
            <p
              className="font-display text-[clamp(2rem,5.5vw,4.6rem)] leading-[1.05] font-extralight text-balance"
              style={{
                textAlign: i % 2 === 0 ? "left" : "right",
                marginLeft: i % 2 === 0 ? "0" : "auto",
                maxWidth: "44ch",
              }}
            >
              {s}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
