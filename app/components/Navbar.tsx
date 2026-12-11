const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy/70 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <a href="#top" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent font-bold text-navy">
            KM
          </span>
          <span className="leading-tight">
            <span className="block font-semibold">Kelvin Maeri</span>
            <span className="block font-mono text-[10px] uppercase tracking-widest text-zinc-400">
              IT · Network · SOC
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-8 text-sm text-zinc-300 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="transition hover:text-accent">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="rounded-full bg-accent px-5 py-2 text-sm font-medium text-navy transition hover:opacity-80"
        >
          Contact
        </a>
      </nav>
    </header>
  );
}