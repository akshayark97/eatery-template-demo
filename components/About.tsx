import { site } from "@/config/site";

export default function About() {
  const a = site.about;
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <div className="overflow-hidden rounded-2xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={a.image}
            alt={a.heading}
            className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105"
          />
        </div>
        <div>
          <span
            className="text-sm font-semibold uppercase tracking-[0.25em]"
            style={{ color: "var(--primary)" }}
          >
            Our story
          </span>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
            {a.heading}
          </h2>
          <p className="mt-5 text-lg leading-relaxed opacity-80">{a.body}</p>
        </div>
      </div>
    </section>
  );
}
