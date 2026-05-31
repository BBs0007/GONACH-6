import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/59100000000"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center h-14 w-14 rounded-full bg-[oklch(0.7_0.18_150)] text-white shadow-elevated hover:scale-110 transition-smooth"
    >
      <MessageCircle size={26} />
      <span className="sr-only">Contactar por WhatsApp</span>
    </a>
  );
}