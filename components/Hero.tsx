import { MapPin, Phone } from "lucide-react";
import { site } from "@/config/site";
import { telLink, whatsappLink } from "@/lib/theme";

export default function Hero() {
  const light = site.theme.heroText === "light";
  const fg = light ? "#ffffff" : "var(--ink)";

  return (
    <section id="top" className="relative min-h-[88vh] w-full overflow-hidden">
      {/* Hero image */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={site.hero}
        alt={site.name}
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* Readability scrim */}
      <div
        className="absolute inset-0"
        style={{
          background: light
            ? "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.15) 40%, rgba(0,0,0,0.6) 100%)"
            : "linear-gradient(180deg, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0.2) 40%, rgba(255,255,255,0.75) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto flex min-h-[88vh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28">
        <p
          className="reveal mb-3 text-sm font-semibold uppercase tracking-[0.25em]"
          style={{ color: site.theme.accent, animationDelay: "0.05s" }}
        >
          {site.shortPitch}
        </p>
        <h1
          className="reveal max-w-3xl font-[family-name:var(--font-display)] text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
          style={{ color: fg, animationDelay: "0.15s" }}
        >
          {site.name}
        </h1>
        <p
          className="reveal mt-5 max-w-xl text-lg leading-relaxed sm:text-xl"
          style={{ color: fg, opacity: 0.92, animationDelay: "0.25s" }}
        >
          {site.tagline}
        </p>

        <div
          className="reveal mt-8 flex flex-wrap gap-3"
          style={{ animationDelay: "0.35s" }}
        >
          <a
            href={whatsappLink()}
            className="rounded-full px-7 py-3.5 text-sm font-semibold shadow-lg transition-transform hover:-translate-y-0.5"
            style={{ background: "var(--primary)", color: "#fff" }}
          >
            Book a table
          </a>
          <a
            href="#menu"
            className="rounded-full border px-7 py-3.5 text-sm font-semibold backdrop-blur transition-colors"
            style={{
              borderColor: light ? "rgba(255,255,255,0.6)" : "var(--ink)",
              color: fg,
            }}
          >
            See the menu
          </a>
        </div>

        <div
          className="reveal mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm"
          style={{ color: fg, opacity: 0.9, animationDelay: "0.45s" }}
        >
          <span className="inline-flex items-center gap-2">
            <MapPin size={15} /> {site.address}
          </span>
          <a href={telLink()} className="inline-flex items-center gap-2 hover:underline">
            <Phone size={15} /> {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
