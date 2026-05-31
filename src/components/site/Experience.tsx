import { Reveal, Counter } from "./Reveal";
import { Layers, HeartHandshake, ShieldCheck, Globe2 } from "lucide-react";

const stats = [
  { icon: Layers, value: 4, suffix: "", label: "Áreas de Servicio" },
  { icon: HeartHandshake, value: 100, suffix: "%", label: "Compromiso" },
  { icon: ShieldCheck, value: 0, suffix: "", label: "Altos Estándares de Seguridad", text: "Altos" },
  { icon: Globe2, value: 0, suffix: "", label: "Cobertura Nacional", text: "Nacional" },
];

export function Experience() {
  return (
    <section id="experiencia" className="relative py-24 lg:py-32 bg-primary text-primary-foreground overflow-hidden">
      <div className="absolute inset-0 opacity-20"
        style={{ backgroundImage: "radial-gradient(circle at 20% 20%, oklch(0.72 0.18 230 / 0.6), transparent 50%), radial-gradient(circle at 80% 80%, oklch(0.55 0.21 245 / 0.5), transparent 55%)" }}
      />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <Reveal>
            <span className="text-sm font-semibold tracking-widest uppercase text-accent">Experiencia en Campo</span>
            <h2 className="mt-3 font-display text-4xl lg:text-5xl font-extrabold leading-tight">
              Resultados confiables, ejecutados con rigor técnico.
            </h2>
            <p className="mt-6 text-lg text-white/80 leading-relaxed">
              Nuestro equipo ha participado en importantes proyectos de infraestructura, incluyendo el
              desarrollo de la nueva sucursal de <strong className="text-white">TIGO en Yacuiba</strong>,
              demostrando nuestra capacidad técnica y compromiso para entregar resultados confiables.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <div className="grid grid-cols-2 gap-5">
              {stats.map((s, i) => (
                <div key={i} className="rounded-2xl border border-white/15 bg-white/5 backdrop-blur p-6 hover:border-accent/50 transition-smooth">
                  <s.icon size={28} className="text-accent mb-4" />
                  <div className="font-display text-4xl lg:text-5xl font-extrabold tracking-tight">
                    {s.text ? s.text : <Counter to={s.value} suffix={s.suffix} />}
                  </div>
                  <p className="mt-2 text-sm text-white/75">{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}