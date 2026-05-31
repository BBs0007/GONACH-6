import { ArrowRight, MessageCircle } from "lucide-react";
import { Reveal } from "./Reveal";

export function CTA() {
  return (
    <section className="py-20 lg:py-28 px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-cta px-8 py-16 lg:px-16 lg:py-20 text-white shadow-elevated">
            <div className="absolute inset-0 opacity-30"
              style={{ backgroundImage: "radial-gradient(circle at 80% 20%, oklch(1 0 0 / 0.3), transparent 50%)" }}
            />
            <div className="relative grid lg:grid-cols-[1fr_auto] gap-10 items-center">
              <div>
                <h2 className="font-display text-4xl lg:text-5xl font-extrabold leading-tight max-w-2xl">
                  ¿Necesitas un socio técnico confiable?
                </h2>
                <p className="mt-5 text-lg text-white/85 max-w-xl">
                  Permítenos ayudarte a ejecutar tu próximo proyecto con eficiencia, seguridad y calidad.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                <a href="#contacto" className="group inline-flex items-center justify-center gap-2 rounded-full bg-white text-primary px-7 py-4 font-semibold hover:scale-105 transition-smooth">
                  Solicitar Cotización
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </a>
                <a href="https://wa.me/59100000000" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 backdrop-blur px-7 py-4 font-semibold hover:bg-white/20 transition-smooth">
                  <MessageCircle size={18} /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}