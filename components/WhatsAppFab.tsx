import { site } from '@/lib/content/site';

export function WhatsAppFab() {
  const phone = site.whatsapp.replace(/\D/g, '');
  const msg = encodeURIComponent("Hi, I'd like to book a free consultation about an IV drip.");
  return (
    <a
      href={`https://wa.me/${phone}?text=${msg}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="md:hidden fixed right-4 bottom-20 z-40 rounded-full bg-[#25D366] text-white w-12 h-12 flex items-center justify-center shadow-soft"
    >
      <span aria-hidden="true" className="font-bold">W</span>
    </a>
  );
}
