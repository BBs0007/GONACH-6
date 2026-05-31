import { Reveal } from "./Reveal";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import electricos from "@/assets/gallery/electricos.jpeg";
import infraestructura from "@/assets/gallery/infraestructura.jpeg";
import espacios from "@/assets/gallery/espacios.jpeg";
import pisos from "@/assets/gallery/pisos.jpeg";
import vidrio from "@/assets/gallery/vidrio.jpeg";
import hidrosanitarios from "@/assets/gallery/hidrosanitarios.jpeg";
import altura from "@/assets/gallery/altura.jpeg";

const images = [
  { src: electricos, alt: "Gestión y control de sistemas eléctricos" },
  { src: infraestructura, alt: "Adecuación y mantenimiento de infraestructura" },
  { src: pisos, alt: "Instalación y acabados de pisos cerámicos" },
  { src: altura, alt: "Trabajos en altura" },
  { src: espacios, alt: "Mantenimiento y adecuación de espacios" },
  { src: vidrio, alt: "Sistemas en vidrio templado" },
  { src: hidrosanitarios, alt: "Equipos hidrosanitarios" },
];

export function Gallery() {
  return (
    <section id="galeria" className="py-24 lg:py-32 bg-background relative overflow-hidden">
      <div className="absolute -top-32 -left-32 w-[420px] h-[420px] rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute -bottom-32 -right-32 w-[420px] h-[420px] rounded-full bg-accent/10 blur-3xl" />
      <div className="mx-auto max-w-7xl px-6 lg:px-10 relative">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-sm font-semibold tracking-widest uppercase text-accent">Nuestro Trabajo</span>
            <h2 className="mt-3 font-display text-4xl lg:text-5xl font-extrabold text-foreground">
              Galería de <span className="text-gradient-brand">Proyectos</span>
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Una muestra del compromiso, calidad y experiencia que entregamos en cada servicio.
            </p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-16">
            <Carousel opts={{ align: "start", loop: true }} className="w-full">
              <CarouselContent className="-ml-4">
                {images.map((img) => (
                  <CarouselItem key={img.alt} className="pl-4 md:basis-1/2 lg:basis-1/3">
                    <div className="relative overflow-hidden rounded-2xl bg-card shadow-card hover:shadow-elevated transition-smooth group">
                      <img
                        src={img.src}
                        alt={img.alt}
                        loading="lazy"
                        className="w-full h-auto object-contain group-hover:scale-[1.02] transition-transform duration-700"
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden md:flex -left-4 lg:-left-6 h-12 w-12 bg-primary text-primary-foreground hover:bg-primary/90 border-0 shadow-elevated" />
              <CarouselNext className="hidden md:flex -right-4 lg:-right-6 h-12 w-12 bg-primary text-primary-foreground hover:bg-primary/90 border-0 shadow-elevated" />
            </Carousel>
          </div>
        </Reveal>
      </div>
    </section>
  );
}