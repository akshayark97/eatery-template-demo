import { site } from "@/config/site";

export default function Header() {
  return (
    <header className="absolute top-0 left-0 right-0 z-30">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <a
          href="#top"
          className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight"
          style={{
            color: site.theme.heroText === "light" ? "#fff" : "var(--ink)",
          }}
        >
          {site.logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={site.logo} alt={site.name} className="h-9" />
          ) : (
            site.name
          )}
        </a>
        <nav
          className="hidden gap-7 text-sm font-medium md:flex"
          style={{
            color: site.theme.heroText === "light" ? "#fff" : "var(--ink)",
          }}
        >
          <a href="#menu" className="opacity-90 hover:opacity-100">Menu</a>
          <a href="#about" className="opacity-90 hover:opacity-100">About</a>
          <a href="#visit" className="opacity-90 hover:opacity-100">Visit</a>
        </nav>
      </div>
    </header>
  );
}
