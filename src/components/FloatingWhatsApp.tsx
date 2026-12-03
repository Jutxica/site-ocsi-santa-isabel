import { MessageCircle } from "lucide-react";

interface FloatingWhatsAppProps {
  href: string;
  label: string;
}

export function FloatingWhatsApp({ href, label }: FloatingWhatsAppProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 bg-[#16A34A] hover:bg-[#15803D] text-white pl-3.5 pr-4 sm:pr-5 py-3 rounded-full shadow-lg transition-transform hover:scale-[1.03] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#16A34A]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline text-xs font-semibold tracking-wide">
        {label}
      </span>
    </a>
  );
}
