import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { site } from "@/config/site";
import { themeVars } from "@/lib/theme";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600", "700"],
});
const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700"],
});

// SEO is a real selling point — tell the owner their place will show
// up on Google. This generates that automatically from config.
export const metadata: Metadata = {
  title: `${site.name} — ${site.tagline}`,
  description: `${site.shortPitch} ${site.address}. ${site.hoursShort}.`,
  keywords: [site.name, site.kind, "Bengaluru", "Kammanahalli", "menu"],
  openGraph: {
    title: site.name,
    description: site.tagline,
    type: "website",
    images: site.hero ? [{ url: site.hero }] : [],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${fraunces.variable} ${manrope.variable} grain`}
        style={themeVars()}
      >
        {children}
      </body>
    </html>
  );
}
