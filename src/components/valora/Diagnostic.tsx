import { useState } from "react";
import { Reveal } from "./Reveal";

const fields = [
  { name: "name", label: "Nome", type: "text" },
  { name: "firm", label: "Nome do Escritório", type: "text" },
  { name: "area", label: "Área de Atuação", type: "text" },
  { name: "instagram", label: "Instagram", type: "text" },
  { name: "website", label: "Website", type: "url" },
  { name: "whatsapp", label: "WhatsApp", type: "tel" },
  { name: "revenue", label: "Faixa de Faturamento", type: "text" },
  { name: "goal", label: "Objetivo Principal", type: "text" },
];

export function Diagnostic() {
  const [sent, setSent] = useState(false);
  return (
    <section id="diagnostic" className="relative py-40 md:py-56 px-6 md:px-14 grain border-t border-foreground/10">
      <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-16">
        <div className="md:col-span-5">
          <Reveal>
            <div className="text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-10">— 04  /  Aplicação</div>
            <h2 className="font-display text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.05] font-light text-balance">
              Nem toda advocacia está pronta para <span className="italic text-muted-foreground/80">posicionamento estratégico</span>.
            </h2>
            <div className="mt-12 space-y-8 text-[14px] leading-[1.9] text-muted-foreground font-light max-w-md">
              <p>
                A Valora Company trabalha com um número limitado de escritórios brasileiros nos Estados Unidos.
              </p>
              <p>
                O diagnóstico estratégico permite identificar falhas de percepção, oportunidades
                de posicionamento e pontos de autoridade que impactam diretamente a aquisição de clientes premium.
              </p>
            </div>
            <div className="mt-12 flex items-center gap-4 text-[10px] tracking-[0.3em] uppercase text-foreground/60">
              <span className="w-8 h-px bg-foreground/40" />
              Processo Seletivo Privado
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="md:col-span-7">
          {sent ? (
            <div className="border border-foreground/15 p-16 text-center">
              <div className="font-display text-2xl font-light mb-4">Aplicação recebida.</div>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-sm mx-auto">
                Sua candidatura está em análise. Caso aprovada, retornaremos em até 72 horas.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10"
            >
              {fields.map((f) => (
                <label key={f.name} className="block">
                  <span className="block text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-3">
                    {f.label}
                  </span>
                  <input
                    required
                    type={f.type}
                    name={f.name}
                    className="w-full bg-transparent border-b border-foreground/20 focus:border-foreground py-3 text-[15px] font-light text-foreground outline-none transition-colors duration-500 placeholder:text-muted-foreground/40"
                  />
                </label>
              ))}
              <div className="md:col-span-2 mt-6">
                <button
                  type="submit"
                  className="group relative inline-flex items-center gap-4 px-10 py-5 border border-foreground/25 hover:border-foreground/80 transition-all duration-700 overflow-hidden"
                >
                  <span className="absolute inset-0 bg-foreground translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]" />
                  <span className="relative text-[11px] tracking-[0.3em] uppercase group-hover:text-background transition-colors duration-700">
                    Aplicar Para Diagnóstico
                  </span>
                  <span className="relative group-hover:text-background transition-colors duration-700">→</span>
                </button>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
