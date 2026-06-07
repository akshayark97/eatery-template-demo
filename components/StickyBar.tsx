"use client";

import { MapPin, MessageCircle, Phone } from "lucide-react";
import { site } from "@/config/site";
import { telLink, whatsappLink } from "@/lib/theme";

// The single most valuable element for a local eatery: a fixed bar
// so a phone visitor can call, WhatsApp, or get directions in one tap.
export default function StickyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 md:hidden">
      <div
        className="m-3 flex overflow-hidden rounded-2xl shadow-2xl"
        style={{ background: "var(--ink)" }}
      >
        <a
          href={telLink()}
          className="flex flex-1 flex-col items-center gap-0.5 py-3 text-white"
        >
          <Phone size={18} />
          <span className="text-[11px] font-semibold">Call</span>
        </a>
        <a
          href={whatsappLink()}
          className="flex flex-1 flex-col items-center gap-0.5 py-3 font-semibold text-white"
          style={{ background: "var(--primary)" }}
        >
          <MessageCircle size={18} />
          <span className="text-[11px]">WhatsApp</span>
        </a>
        <a
          href={site.mapsUrl}
          target="_blank"
          rel="noreferrer"
          className="flex flex-1 flex-col items-center gap-0.5 py-3 text-white"
        >
          <MapPin size={18} />
          <span className="text-[11px] font-semibold">Directions</span>
        </a>
      </div>
    </div>
  );
}
