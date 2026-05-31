import { ArrowRight, ShieldCheck, BadgeCheck, MapPin, Award } from "lucide-react";
import hero from "@/assets/hero-tower.jpg";

const indicators = [
  { icon: ShieldCheck, label: "Seguridad Primero" },
  { icon: BadgeCheck, label: "Equipo Técnico Certificado" },
  { icon: MapPin, label: "Servicio a Nivel Nacional" },
  { icon: Award, label: "Altos Estándares de Calidad" },
];

export function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden">
      <img
        src={hero}
        alt="Torre de telecomunicaciones al atardecer"
        width={1920}
        height={1080}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0" style={{ backgroundImage: "var(--gradient-hero-overlay)" }} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_oklch(0.72_0.18_230/0.25),_transparent_60%)]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 py-32 lg:py-40 text-white">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 backdrop-blur px-4 py-1.5 text-xs font-medium tracking-wider uppercase mb-8 animate-fade-in">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
            Servicios Generales · Bolivia
          </div>

          <h1 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight animate-fade-in">
            Soluciones Integrales en{" "}
            <span className="text-gradient-brand bg-[linear-gradient(120deg,#ffffff,#00AEEF)] bg-clip-text text-transparent">
              Infraestructura y Tecnología
            </span>
          </h1>

          <p className="mt-6 text-lg lg:text-xl text-white/85 max-w-2xl leading-relaxed animate-fade-in">
            Brindamos servicios especializados en telecomunicaciones, obras civiles, sistemas HVAC y
            mantenimiento técnico con los más altos estándares de seguridad, eficiencia y calidad.
          </p>

          <div className="mt-10 flex flex-wrap gap-4 animate-fade-in">
            <a
              href="#contacto"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-cta px-7 py-4 text-base font-semibold hover:scale-105 transition-smooth"
            >
              Solicitar Cotización
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contacto"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 backdrop-blur px-7 py-4 text-base font-semibold hover:bg-white/10 transition-smooth"
            >
              Contáctanos
            </a>
          </div>

          <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-5 max-w-3xl">
            {indicators.map((ind, i) => (
              <div
                key={i}
                className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 backdrop-blur px-4 py-3 animate-fade-in"
              >
                <ind.icon size={20} className="text-accent shrink-0" />
                <span className="text-sm font-medium text-white/90">{ind.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/60 text-xs tracking-widest uppercase">
        Desplázate
      </div>
    </section>
  );
}