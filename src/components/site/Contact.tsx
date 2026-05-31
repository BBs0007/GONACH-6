import { useState } from "react";
import { Phone, Mail, MapPin, MessageCircle, Facebook, Instagram, Linkedin, Send } from "lucide-react";
import { z } from "zod";
import { Reveal } from "./Reveal";
import { toast } from "sonner";

const schema = z.object({
  name: z.string().trim().min(2, "Nombre demasiado corto").max(100),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  phone: z.string().trim().min(6, "Teléfono inválido").max(30),
  email: z.string().trim().email("Correo inválido").max(160),
  message: z.string().trim().min(10, "Mensaje muy corto").max(1000),
});

export function Contact() {
  const [loading, setLoading] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse(Object.fromEntries(fd.entries()));
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Datos inválidos");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("¡Mensaje enviado! Te responderemos pronto.");
      e.currentTarget.reset();
    }, 700);
  }

  return (
    <section id="contacto" className="py-24 lg:py-32 bg-muted/40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="max-w-3xl">
            <span className="text-sm font-semibold tracking-widest uppercase text-accent">Contáctanos</span>
            <h2 className="mt-3 font-display text-4xl lg:text-5xl font-extrabold text-foreground">
              Hablemos sobre tu próximo proyecto
            </h2>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-10 mt-14">
          <Reveal>
            <div className="rounded-2xl bg-gradient-brand p-[1px] shadow-card h-full">
              <div className="rounded-2xl bg-card p-8 lg:p-10 h-full">
                <h3 className="font-display text-2xl font-bold text-foreground mb-6">Información de contacto</h3>
                <ul className="space-y-5">
                  {[
                    { icon: MessageCircle, label: "WhatsApp Directo", value: "+591 000 00000", href: "https://wa.me/59100000000" },
                    { icon: Phone, label: "Teléfono", value: "+591 000 00000", href: "tel:+59100000000" },
                    { icon: Mail, label: "Correo Electrónico", value: "contacto@gonach.bo", href: "mailto:contacto@gonach.bo" },
                    { icon: MapPin, label: "Ubicación", value: "Bolivia · Cobertura Nacional", href: "#" },
                  ].map((c) => (
                    <li key={c.label}>
                      <a href={c.href} className="flex items-start gap-4 group">
                        <div className="h-11 w-11 rounded-xl bg-gradient-cta flex items-center justify-center text-white shrink-0 group-hover:scale-110 transition-smooth">
                          <c.icon size={20} />
                        </div>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{c.label}</p>
                          <p className="text-foreground font-medium group-hover:text-accent transition-smooth">{c.value}</p>
                        </div>
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-8 border-t border-border">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">Síguenos</p>
                  <div className="flex gap-3">
                    {[Facebook, Instagram, Linkedin].map((I, i) => (
                      <a key={i} href="#" className="h-10 w-10 rounded-full bg-muted hover:bg-gradient-cta hover:text-white text-foreground flex items-center justify-center transition-smooth">
                        <I size={18} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form onSubmit={onSubmit} className="rounded-2xl bg-card border border-border p-8 lg:p-10 shadow-card space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <Field name="name" label="Nombre completo" required />
                <Field name="company" label="Empresa" />
                <Field name="phone" label="Teléfono" required />
                <Field name="email" label="Correo electrónico" type="email" required />
              </div>
              <Field name="message" label="Mensaje" textarea required />
              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-cta text-white font-semibold px-7 py-4 shadow-glow hover:scale-[1.02] transition-smooth disabled:opacity-60"
              >
                {loading ? "Enviando…" : (<>Enviar Mensaje <Send size={18} /></>)}
              </button>
              <p className="text-xs text-muted-foreground text-center">Responderemos en menos de 24 horas.</p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({ name, label, type = "text", required, textarea }: { name: string; label: string; type?: string; required?: boolean; textarea?: boolean }) {
  const cls = "w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition";
  return (
    <label className={textarea ? "block" : "block"}>
      <span className="text-sm font-semibold text-foreground mb-1.5 block">
        {label} {required && <span className="text-accent">*</span>}
      </span>
      {textarea ? (
        <textarea name={name} required={required} rows={5} maxLength={1000} className={cls} />
      ) : (
        <input name={name} type={type} required={required} maxLength={160} className={cls} />
      )}
    </label>
  );
}