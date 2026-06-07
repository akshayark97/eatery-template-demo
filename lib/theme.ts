import { site } from "@/config/site";

// Builds the inline CSS-variable style object applied at the root,
// so every component just uses var(--primary) etc. and each client
// is re-themed entirely from config/site.ts.
export function themeVars(): React.CSSProperties {
  const t = site.theme;
  return {
    // @ts-expect-error custom properties
    "--bg": t.bg,
    "--ink": t.ink,
    "--primary": t.primary,
    "--accent": t.accent,
    "--surface": t.surface,
  };
}

// WhatsApp deep link with prefilled message.
export function whatsappLink(): string {
  const text = encodeURIComponent(site.whatsappMessage || "");
  return `https://wa.me/${site.whatsapp}?text=${text}`;
}

export function telLink(): string {
  return `tel:${site.phone.replace(/\s/g, "")}`;
}
