import { site } from "@/config/site";

export default function Gallery() {
  const imgs = site.gallery.filter(Boolean);
  if (imgs.length === 0) return null;

  return (
    <section className="mx-auto max-w-6xl px-5 py-20 md:py-24">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {imgs.map((src, i) => (
          <div
            key={src}
            className={`overflow-hidden rounded-xl ${
              i === 0 ? "col-span-2 row-span-2 md:col-span-2 md:row-span-2" : ""
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={`${site.name} ${i + 1}`}
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-110"
              style={{ minHeight: i === 0 ? 320 : 150 }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
