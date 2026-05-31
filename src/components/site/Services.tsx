import { RadioTower, Building2, Wind, Wrench, ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import telecom from "@/assets/service-telecom.jpg";
import civil from "@/assets/service-civil.jpg";
import hvac from "@/assets/service-hvac.jpg";
import support from "@/assets/service-support.jpg";

const services = [
  {
    icon: RadioTower,
    image: telecom,
    title: "Energía y Telecomunicaciones",
    items: [
      "Montaje y desmontaje de estructuras de telecomunicaciones",
      "Infraestructura de soporte de antenas",
      "Instalación de shelters",
      "Mantenimiento preventivo de radiobases",
      "Trabajos eléctricos básicos",
    ],
  },
  {
    icon: Building2,
    image: civil,
    title: "Infraestructura y Obras Civiles",
    items: [
      "Proyectos de construcción",
      "Mantenimiento de edificaciones",
      "Reparaciones estructurales",
      "Pintura y acabados técnicos",
      "Mejoras de espacios",
    ],
  },
  {
    icon: Wind,
    image: hvac,
    title: "Sistemas HVAC",
    items: [
      "Instalación de aires acondicionados",
      "Mantenimiento preventivo y correctivo",
      "Limpieza y diagnóstico",
      "Optimización de eficiencia energética",
    ],
  },
  {
    icon: Wrench,
    image: support,
    title: "Soporte Técnico General",
    items: [
      "Servicios técnicos complementarios",
      "Soporte industrial en campo",
      "Soluciones personalizadas para proyectos",
    ],
  },
];

export function Services() {
  return (
    <section id="servicios" className="py-24 lg:py-32 bg-muted/40 relative overflow-hidden">
      <div className="absolute -top-40 -right-40 w-[480px] h-[480px] rounded-full bg-accent/10 blur-3xl" />
      <div className="mx-auto max-w-7xl px-6 lg:px-10 relative">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-sm font-semibold tracking-widest uppercase text-accent">Nuestros Servicios</span>
            <h2 className="mt-3 font-display text-4xl lg:text-5xl font-extrabold text-foreground">
              Soluciones técnicas integrales en <span className="text-gradient-brand">múltiples sectores</span>
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Entregamos soluciones técnicas integrales adaptadas a la realidad operativa de cada cliente.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6 mt-16">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 80}>
              <article className="group relative overflow-hidden rounded-2xl bg-card shadow-card hover:shadow-elevated hover:-translate-y-1 transition-smooth h-full">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={s.image}
                    alt={s.title}
                    width={1024}
                    height={768}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-smooth duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-xl bg-white/95 backdrop-blur flex items-center justify-center text-primary shadow-glow">
                        <s.icon size={22} />
                      </div>
                      <h3 className="font-display text-xl lg:text-2xl font-bold text-white drop-shadow">
                        {s.title}
                      </h3>
                    </div>
                    <ArrowUpRight className="text-white/80 group-hover:text-white group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
                <div className="relative overflow-hidden">
                  <ul className="p-7 space-y-3 relative z-10 transition-colors duration-500 group-hover:text-white">
                    {s.items.map((it) => (
                      <li key={it} className="flex items-start gap-3 text-muted-foreground transition-colors duration-500 group-hover:text-white">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent shrink-0 transition-colors duration-500 group-hover:bg-white" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-brand translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-0" />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}