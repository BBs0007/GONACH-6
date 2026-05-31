import { Reveal } from "./Reveal";
import { ShieldCheck, HeartHandshake, Ruler, Scale, Award, Lightbulb } from "lucide-react";

const values = [
  { icon: ShieldCheck, label: "Responsabilidad" },
  { icon: HeartHandshake, label: "Compromiso" },
  { icon: Ruler, label: "Disciplina Técnica" },
  { icon: Scale, label: "Integridad" },
  { icon: Award, label: "Calidad" },
  { icon: Lightbulb, label: "Innovación" },
];

export function Values() {
  return (
    <section id="valores" className="py-24 lg:py-32 bg-muted/40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-sm font-semibold tracking-widest uppercase text-accent">Valores Corporativos</span>
            <h2 className="mt-3 font-display text-4xl lg:text-5xl font-extrabold text-foreground">
              Nuestros valores fundamentales
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-6 gap-5 mt-14">
          {values.map((v, i) => (
            <Reveal key={v.label} delay={i * 60}>
              <div className="group relative overflow-hidden flex flex-col items-center text-center rounded-2xl bg-card border border-border p-6 hover:border-accent hover:-translate-y-1 transition-smooth h-full">
                <div className="pointer-events-none absolute inset-0 bg-gradient-brand translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-0" />
                <div className="relative z-10 flex flex-col items-center">
                  <div className="h-16 w-16 rounded-2xl bg-gradient-brand group-hover:bg-white group-hover:bg-none flex items-center justify-center text-white group-hover:text-primary mb-4 group-hover:rotate-6 transition-smooth">
                    <v.icon size={28} />
                  </div>
                  <h3 className="font-display font-bold text-foreground group-hover:text-white transition-colors duration-500">{v.label}</h3>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}