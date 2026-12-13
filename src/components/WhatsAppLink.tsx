import { whatsappLink } from "@/lib/whatsapp";

export function WhatsAppLink({ message, className, children }: { message: string; className?: string; children: React.ReactNode }) {
  return (
    <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}
