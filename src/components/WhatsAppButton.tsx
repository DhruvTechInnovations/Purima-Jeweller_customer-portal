"use client";

import WhatsAppIcon from "./Whatsapp";

export default function WhatsAppButton() {
  const phoneNumber = "919533942594";
  const message = encodeURIComponent("Hi Purnima Jeweller");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 group flex items-center select-none"
    >
      {/* Tooltip / Greeting pill */}
      <span className="hidden sm:inline-flex items-center gap-2 bg-white/95 backdrop-blur-md text-gray-900 text-xs sm:text-sm font-medium px-3.5 py-2 rounded-full shadow-lg border border-emerald-100 mr-3 transform translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        Welcome to Purnima Jeweller
      </span>

      {/* Button Container with Pulsing Halo */}
      <div className="relative flex items-center justify-center">
        <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500/40 opacity-75 animate-ping" />

        <div className="relative flex items-center justify-center w-14 h-14 bg-gradient-to-tr from-emerald-600 to-green-500 text-white rounded-full shadow-xl hover:scale-110 active:scale-95 transition-all duration-300 hover:shadow-emerald-500/50 hover:shadow-2xl border-2 border-white/30">
          <WhatsAppIcon className="w-7 h-7 text-white fill-current" />
        </div>
      </div>
    </a>
  );
}
