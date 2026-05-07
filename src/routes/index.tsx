import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/valora/Nav";
import { Hero } from "@/components/valora/Hero";
import { Problem } from "@/components/valora/Problem";
import { Practice } from "@/components/valora/Practice";
import { Difference } from "@/components/valora/Difference";
import { Diagnostic } from "@/components/valora/Diagnostic";
import { Statement } from "@/components/valora/Statement";
import { Closing } from "@/components/valora/Closing";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Valora Company — Branding estratégico para advocacias premium" },
      {
        name: "description",
        content:
          "Estúdio estratégico privado. Posicionamos advocacias brasileiras nos Estados Unidos com branding, autoridade digital e percepção premium.",
      },
      { property: "og:title", content: "Valora Company" },
      {
        property: "og:description",
        content:
          "Branding estratégico para advocacias brasileiras nos Estados Unidos.",
      },
    ],
  }),
});

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground antialiased overflow-x-hidden">
      <Nav />
      <Hero />
      <Problem />
      <Practice />
      <Difference />
      <Diagnostic />
      <Statement />
      <Closing />
    </main>
  );
}
