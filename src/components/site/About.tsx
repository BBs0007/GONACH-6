import { Target, Eye, Award, Users, Wrench, ShieldCheck } from "lucide-react";
import { Reveal, Counter } from "./Reveal";
import missionImg from "@/assets/mission.jpg";
import visionImg from "@/assets/vision.jpg";
import teamImg from "@/assets/about-team.jpg";
import workImg from "@/assets/about-work.jpg";

export function About() {
  return (
    <section id="nosotros" className="py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="max-w-3xl">
            <span className="text-sm font-semibold tracking-widest uppercase text-accent">Quiénes Somos</span>
            <h2 className="mt-3 font-display text-4xl lg:text-5xl font-extrabold text-foreground">
              Construimos confianza a través de la <span className="text-gradient-brand">excelencia técnica</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-5 gap-12 mt-14">
          <div className="lg:col-span-3 space-y-8">
            {/* Image collage */}
            <Reveal>
              <div className="relative h-[420px] lg:h-[460px]">
                {/* Decorative gradient blob */}
                <div className="absolute -top-6 -left-6 h-40 w-40 rounded-full bg-gradient-brand opacity-20 blur-3xl animate-pulse" />
                <div className="absolute -bottom-6 -right-6 h-48 w-48 rounded-full bg-accent/20 blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />

                {/* Main image */}
                <div className="absolute top-0 left-0 w-[72%] h-[78%] rounded-3xl overflow-hidden shadow-elevated group">
                  <img
                    src={teamImg}
                    alt="Equipo técnico de GONACH planificando un proyecto de infraestructura"
                    loading="lazy"
                    width={1280}
                    height={896}
                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 via-transparent to-transparent" />
                </div>

                {/* Secondary floating image */}
                <div className="absolute bottom-0 right-0 w-[52%] h-[58%] rounded-3xl overflow-hidden shadow-elevated ring-4 ring-background group animate-[float_6s_ease-in-out_infinite]">
                  <img
                    src={workImg}
                    alt="Técnico de GONACH en mantenimiento especializado"
                    loading="lazy"
                    width={1024}
                    height={1280}
                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                  />
                </div>

                {/* Floating badge */}
                <div className="absolute top-4 right-2 lg:right-8 bg-card/95 backdrop-blur-md rounded-2xl px-5 py-4 shadow-elevated border border-border animate-[float_5s_ease-in-out_infinite] [animation-delay:0.5s]">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-gradient-cta flex items-center justify-center text-white">
                      <Award size={20} />
                    </div>
                    <div>
                      <div className="font-display text-2xl font-extrabold text-foreground leading-none">
                        <Counter to={10} suffix="+" />
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">Años de experiencia</div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Text content */}
            <Reveal delay={150} className="space-y-5 text-lg leading-relaxed text-muted-foreground">
              <p>
              <strong className="text-foreground">GONACH Servicios Generales</strong> es una empresa especializada
              en brindar soluciones integrales en infraestructura, mantenimiento y servicios técnicos para
              sectores estratégicos como energía y telecomunicaciones, obras civiles y sistemas HVAC.
              </p>
              <p>
                Somos un equipo técnico altamente comprometido, enfocado en entregar soluciones eficientes,
                seguras y de alta calidad, adaptadas a las necesidades únicas de cada cliente y entorno operativo.
              </p>
            </Reveal>

            {/* Stats grid */}
            <Reveal delay={250}>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { icon: Users, value: 50, suffix: "+", label: "Proyectos entregados" },
                  { icon: Wrench, value: 4, suffix: "", label: "Sectores especializados" },
                  { icon: ShieldCheck, value: 100, suffix: "%", label: "Compromiso técnico" },
                ].map(({ icon: Icon, value, suffix, label }, i) => (
                  <div
                    key={label}
                    className="group relative rounded-2xl bg-card border border-border p-5 hover:border-accent/60 transition-smooth hover:-translate-y-1"
                    style={{ transitionDelay: `${i * 40}ms` }}
                  >
                    <div className="h-10 w-10 rounded-xl bg-gradient-brand flex items-center justify-center text-white mb-3 group-hover:scale-110 transition-transform duration-500">
                      <Icon size={20} />
                    </div>
                    <div className="font-display text-3xl font-extrabold text-gradient-brand leading-none">
                      <Counter to={value} suffix={suffix} />
                    </div>
                    <div className="text-xs text-muted-foreground mt-2 leading-snug">{label}</div>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Quote */}
            <Reveal delay={350}>
              <div className="relative overflow-hidden rounded-2xl bg-gradient-brand p-[1px]">
                <div className="rounded-2xl bg-card px-6 py-5">
                  <div className="flex items-start gap-4">
                    <div className="text-6xl font-display font-extrabold text-gradient-brand leading-none -mt-2">"</div>
                    <p className="font-display text-lg lg:text-xl font-bold text-foreground italic pt-1">
                      Soluciones Integrales en Infraestructura y Tecnología
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-2 space-y-5">
            <Reveal delay={100}>
              <div className="group relative rounded-2xl bg-gradient-brand p-[1px] shadow-card hover:shadow-elevated transition-smooth">
                <div className="relative overflow-hidden rounded-2xl bg-card h-full">
                  <div className="relative h-40 overflow-hidden">
                    <img src={missionImg} alt="Equipo técnico de GONACH trabajando en infraestructura" loading="lazy" width={1024} height={640} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                  </div>
                  <div className="relative p-7">
                  <div className="pointer-events-none absolute inset-0 bg-gradient-brand translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-0" />
                  <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="h-11 w-11 rounded-xl bg-gradient-cta group-hover:bg-white group-hover:bg-none flex items-center justify-center text-white group-hover:text-primary transition-smooth">
                      <Target size={22} />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-foreground group-hover:text-white transition-colors duration-500">Misión</h3>
                  </div>
                  <p className="text-muted-foreground group-hover:text-white/90 transition-colors duration-500 leading-relaxed">
                    Brindar soluciones integrales de infraestructura, mantenimiento y servicios técnicos
                    especializados con altos estándares de seguridad, eficiencia y calidad.
                  </p>
                  </div>
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={200}>
              <div className="group relative rounded-2xl bg-gradient-brand p-[1px] shadow-card hover:shadow-elevated transition-smooth">
                <div className="relative overflow-hidden rounded-2xl bg-card h-full">
                  <div className="relative h-40 overflow-hidden">
                    <img src={visionImg} alt="Visión de liderazgo en infraestructura y telecomunicaciones" loading="lazy" width={1024} height={640} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                  </div>
                  <div className="relative p-7">
                  <div className="pointer-events-none absolute inset-0 bg-gradient-brand translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-0" />
                  <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="h-11 w-11 rounded-xl bg-gradient-cta group-hover:bg-white group-hover:bg-none flex items-center justify-center text-white group-hover:text-primary transition-smooth">
                      <Eye size={22} />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-foreground group-hover:text-white transition-colors duration-500">Visión</h3>
                  </div>
                  <p className="text-muted-foreground group-hover:text-white/90 transition-colors duration-500 leading-relaxed">
                    Convertirnos en una empresa líder y de confianza en servicios técnicos de infraestructura
                    en Bolivia y la región.
                  </p>
                  </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}