import { site, type MenuItem } from "@/config/site";

const tagLabel: Record<NonNullable<MenuItem["tag"]>, string> = {
  veg: "Veg",
  nonveg: "Non-veg",
  bestseller: "Bestseller",
  new: "New",
};

function Tag({ tag }: { tag: NonNullable<MenuItem["tag"]> }) {
  const isVeg = tag === "veg";
  const isNonVeg = tag === "nonveg";
  if (isVeg || isNonVeg) {
    // little veg/non-veg dot, like Indian menus
    return (
      <span
        className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-[3px] border"
        style={{ borderColor: isVeg ? "#2e7d32" : "#b3261e" }}
        title={tagLabel[tag]}
      >
        <span
          className="h-1.5 w-1.5 rounded-full"
          style={{ background: isVeg ? "#2e7d32" : "#b3261e" }}
        />
      </span>
    );
  }
  return (
    <span
      className="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide"
      style={{ background: "var(--accent)", color: "#3a2c10" }}
    >
      {tagLabel[tag]}
    </span>
  );
}

export default function Menu() {
  return (
    <section
      id="menu"
      className="py-20 md:py-28"
      style={{ background: "var(--surface)" }}
    >
      <div className="mx-auto max-w-5xl px-5">
        <div className="mb-14 text-center">
          <span
            className="text-sm font-semibold uppercase tracking-[0.25em]"
            style={{ color: "var(--primary)" }}
          >
            What we serve
          </span>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight md:text-5xl">
            The Menu
          </h2>
        </div>

        <div className="grid gap-x-14 gap-y-12 md:grid-cols-2">
          {site.menu.map((sec) => (
            <div key={sec.section}>
              <h3
                className="mb-5 flex items-center gap-3 font-[family-name:var(--font-display)] text-2xl font-semibold"
                style={{ color: "var(--primary)" }}
              >
                {sec.section}
                <span
                  className="h-px flex-1"
                  style={{ background: "color-mix(in srgb, var(--ink) 15%, transparent)" }}
                />
              </h3>
              <ul className="space-y-5">
                {sec.items.map((item) => (
                  <li key={item.name} className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        {item.tag && <Tag tag={item.tag} />}
                        <span className="font-semibold">{item.name}</span>
                      </div>
                      {item.desc && (
                        <p className="mt-0.5 text-sm opacity-65">{item.desc}</p>
                      )}
                    </div>
                    <span className="shrink-0 font-semibold tabular-nums opacity-90">
                      {item.price}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
