import logo from "@/assets/logo-white.png";
import { Facebook, Instagram, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-16 grid lg:grid-cols-4 gap-10">
        <div className="lg:col-span-2">
          <div className="flex items-center">
            <img src={logo} alt="GONACH Servicios Generales" className="h-16 w-auto object-contain" />
          </div>
          <p className="mt-5 text-white/75 max-w-md leading-relaxed">
            Soluciones integrales en infraestructura, telecomunicaciones, obras civiles, HVAC y mantenimiento
            técnico con los más altos estándares de seguridad y calidad.
          </p>
        </div>

        <div>
          <h4 className="font-display font-bold mb-4">Enlaces</h4>
          <ul className="space-y-2 text-white/75">
            {[
              ["Inicio", "#inicio"],
              ["Nosotros", "#nosotros"],
              ["Servicios", "#servicios"],
              ["Experiencia", "#experiencia"],
              ["Contacto", "#contacto"],
            ].map(([l, h]) => (
              <li key={h}><a href={h} className="hover:text-accent transition-smooth">{l}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold mb-4">Contacto</h4>
          <ul className="space-y-2 text-white/75 text-sm">
            <li>contacto@gonach.bo</li>
            <li>+591 000 00000</li>
            <li>Bolivia · Cobertura Nacional</li>
          </ul>
          <div className="flex gap-3 mt-5">
            {[Facebook, Instagram, Linkedin].map((I, i) => (
              <a key={i} href="#" className="h-9 w-9 rounded-full bg-white/10 hover:bg-accent flex items-center justify-center transition-smooth">
                <I size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-6 text-sm text-white/60 text-center">
          © 2026 GONACH Servicios Generales. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}