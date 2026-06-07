import { Instagram } from "lucide-react";
import { site } from "@/config/site";

export default function Footer() {
  const order = [
    site.zomato && { label: "Zomato", href: site.zomato },
    site.swiggy && { label: "Swiggy", href: site.swiggy },
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <footer
      className="px-5 py-14"
      style={{ background: "var(--ink)", color: site.theme.bg }}
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="font-[family-name:var(--font-display)] text-2xl font-semibold">
              {site.name}
            </p>
            <p className="mt-1 text-sm opacity-70">{site.address}</p>
            <p className="text-sm opacity-70">{site.hoursShort}</p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm">
            {site.instagram && (
              <a
                href={site.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 opacity-90 hover:opacity-100"
              >
                <Instagram size={16} /> Instagram
              </a>
            )}
            {order.map((o) => (
              <a
                key={o.label}
                href={o.href}
                target="_blank"
                rel="noreferrer"
                className="opacity-90 hover:opacity-100"
              >
                Order on {o.label}
              </a>
            ))}
          </div>
        </div>

        {site.footerNote && (
          <p className="mt-10 text-sm opacity-60">{site.footerNote}</p>
        )}
        <p className="mt-3 text-xs opacity-40">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
