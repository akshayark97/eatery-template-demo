// ════════════════════════════════════════════════════════════════
//  👉 THIS IS THE ONLY FILE YOU EDIT FOR EACH NEW CLIENT.
//  Duplicate the repo, swap the photos in /public/images,
//  rewrite the values below, deploy. ~30 minutes per site.
// ════════════════════════════════════════════════════════════════

export type MenuItem = {
  name: string;
  price: string;
  desc?: string;
  tag?: "veg" | "nonveg" | "bestseller" | "new";
};

export type MenuSection = {
  section: string;
  items: MenuItem[];
};

export const site = {
  // ── Basics ──────────────────────────────────────────────
  name: "Cafe Azure",
  // "cafe" tweaks the wording (Menu vs Our Menu, etc.). Use "restaurant" or "cafe".
  kind: "cafe" as "restaurant" | "cafe",
  tagline: "Wood-fired pizzas, slow coffee & a corner to linger in.",
  // One short line under the name in the hero.
  shortPitch: "Kammanahalli's neighbourhood cafe since 2019.",

  // ── Contact / actions (these power the sticky bottom bar) ──
  phone: "+919999999999", // shown on the Call button
  whatsapp: "919999999999", // country code + number, NO + or spaces
  whatsappMessage: "Hi! I'd like to know more / make a booking.",
  address: "12, 1st Main Road, Kammanahalli, Bengaluru 560084",
  // Get this by searching the place on Google Maps → Share → copy link
  mapsUrl: "https://maps.google.com/?q=Kammanahalli+Bengaluru",
  // Embed src: Google Maps → Share → Embed a map → copy the src="..." URL
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Kammanahalli+Bengaluru&output=embed",

  // ── Hours ───────────────────────────────────────────────
  hoursShort: "11 AM – 11 PM, daily",
  hours: [
    { day: "Mon – Thu", time: "11:00 AM – 11:00 PM" },
    { day: "Fri – Sat", time: "11:00 AM – 12:30 AM" },
    { day: "Sunday", time: "9:00 AM – 11:00 PM" },
  ],

  // ── Socials / ordering (leave "" to hide) ───────────────
  instagram: "https://instagram.com/",
  zomato: "",
  swiggy: "",

  // ── Brand theme (drives all colors site-wide) ───────────
  // Pick two from the restaurant's logo/vibe. That's it.
  theme: {
    bg: "#faf6ef", // page background (warm cream)
    ink: "#2b2118", // main text (deep brown/near-black)
    primary: "#b3541e", // brand accent — buttons, highlights (terracotta)
    accent: "#c79a3a", // secondary accent (mustard/gold)
    surface: "#ffffff", // cards
    // 'dark' or 'light' — controls hero text contrast over the photo
    heroText: "light" as "light" | "dark",
  },

  // ── Images (drop files into /public/images) ─────────────
  hero: "/images/hero.jpg", // wide, appetising hero shot
  logo: "", // optional: "/images/logo.png" (else the name is used)
  gallery: [
    "/images/g1.jpg",
    "/images/g2.jpg",
    "/images/g3.jpg",
    "/images/g4.jpg",
  ],

  // ── About blurb ─────────────────────────────────────────
  about: {
    heading: "A little corner of calm",
    body: "We started Cafe Azure with one idea — great food and great coffee, made without fuss, served somewhere you actually want to sit. Everything's made fresh, the beans are roasted locally, and the dough is proofed overnight. Pull up a chair.",
    image: "/images/about.jpg",
  },

  // ── Menu (add/remove sections and items freely) ─────────
  menu: [
    {
      section: "Wood-Fired Pizzas",
      items: [
        { name: "Margherita", price: "₹320", desc: "San Marzano, fresh basil, fior di latte", tag: "bestseller" },
        { name: "Pepperoni", price: "₹420", desc: "Cup-and-char pepperoni, hot honey", tag: "nonveg" },
        { name: "Garden", price: "₹360", desc: "Roast veg, pesto, rocket", tag: "veg" },
      ],
    },
    {
      section: "Coffee & Cold",
      items: [
        { name: "Cold Brew", price: "₹180", desc: "18-hour steep, served over ice" },
        { name: "Flat White", price: "₹160", desc: "Double shot, locally roasted" },
        { name: "Iced Mocha", price: "₹200", tag: "new" },
      ],
    },
    {
      section: "Plates & Bites",
      items: [
        { name: "Truffle Fries", price: "₹220", desc: "Parmesan, herbs" },
        { name: "Chicken Wings", price: "₹290", desc: "Smoked dry-rub, ranch", tag: "nonveg" },
      ],
    },
  ] as MenuSection[],

  // ── Footer note ─────────────────────────────────────────
  footerNote: "Walk-ins welcome. Reservations for groups of 6+.",
} as const;
