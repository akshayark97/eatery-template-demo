import { Clock, MapPin, Navigation } from "lucide-react";
import { site } from "@/config/site";

export default function Location() {
  return (
    <section id="visit" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="grid gap-10 md:grid-cols-2 md:gap-14">
        <div>
          <span
            className="text-sm font-semibold uppercase tracking-[0.25em]"
            style={{ color: "var(--primary)" }}
          >
            Find us
          </span>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight md:text-5xl">
            Come on in
          </h2>

          <div className="mt-8 space-y-6">
            <div className="flex gap-4">
              <MapPin className="mt-1 shrink-0" size={20} style={{ color: "var(--primary)" }} />
              <div>
                <p className="font-semibold">Address</p>
                <p className="opacity-75">{site.address}</p>
              </div>
            </div>

            <div className="flex gap-4">
              <Clock className="mt-1 shrink-0" size={20} style={{ color: "var(--primary)" }} />
              <div>
                <p className="font-semibold">Hours</p>
                <ul className="mt-1 space-y-1 opacity-75">
                  {site.hours.map((h) => (
                    <li key={h.day} className="flex justify-between gap-8">
                      <span>{h.day}</span>
                      <span className="tabular-nums">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
              style={{ background: "var(--primary)" }}
            >
              <Navigation size={16} /> Get directions
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl shadow-sm">
          <iframe
            title={`Map to ${site.name}`}
            src={site.mapsEmbedUrl}
            className="h-full min-h-[340px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
