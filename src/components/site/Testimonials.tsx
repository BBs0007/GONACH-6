import { Quote, Star } from "lucide-react";
import { Reveal } from "./Reveal";

const items = [
  {
    quote: "GONACH superó nuestras expectativas con profesionalismo, capacidad técnica y entrega puntual.",
    name: "Carlos Mendoza",
    role: "Gerente de Operaciones",
    company: "Andina Telecom",
  },
  {
    quote: "Trabajo prolijo, equipo serio y excelente respuesta ante imprevistos en obra. Recomendados.",
    name: "María Rocha",
    role: "Coordinadora de Proyectos",
    company: "Constructora del Sur",
  },
  {
    quote: "Su mantenimiento preventivo redujo nuestras fallas operativas significativamente. Aliado confiable.",
    name: "Luis Ferreira",
    role: "Jefe de Mantenimiento",
    company: "Industrias Yacuiba",
  },
];

export function Testimonials() {
  return (
    <section id="testimonios" className="py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-sm font-semibold tracking-widest uppercase text-accent">Testimonios</span>
            <h2 className="mt-3 font-display text-4xl lg:text-5xl font-extrabold text-foreground">
              Lo que dicen nuestros clientes
            </h2>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6 mt-14">
          {items.map((t, i) => (
            <Reveal key={i} delay={i * 100}>
              <figure className="group relative overflow-hidden h-full rounded-2xl bg-gradient-to-br from-card to-muted/60 border border-border p-8 shadow-card hover:shadow-elevated hover:-translate-y-1 transition-smooth flex flex-col">
                <div className="pointer-events-none absolute inset-0 bg-gradient-brand translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-0" />
                <div className="relative z-10 flex flex-col h-full">
                  <Quote className="text-accent group-hover:text-white transition-colors duration-500" size={32} />
                  <blockquote className="mt-5 text-lg text-foreground group-hover:text-white transition-colors duration-500 leading-relaxed flex-1">
                    "{t.quote}"
                  </blockquote>
                  <div className="mt-6 pt-6 border-t border-border group-hover:border-white/30 transition-colors duration-500 flex items-center justify-between">
                    <div>
                      <p className="font-display font-bold text-foreground group-hover:text-white transition-colors duration-500">{t.name}</p>
                      <p className="text-sm text-muted-foreground group-hover:text-white/80 transition-colors duration-500">{t.role} · {t.company}</p>
                    </div>
                    <div className="flex gap-0.5 text-accent group-hover:text-white transition-colors duration-500">
                      {Array.from({ length: 5 }).map((_, k) => <Star key={k} size={14} fill="currentColor" />)}
                    </div>
                  </div>
                </div>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}