export default function Footer() {
  const links = [
    { label: "Apple Podcasts", href: "#" },
    { label: "Spotify", href: "#" },
    { label: "Patreon", href: "https://patreon.com/wherethegiantssleep" },
    { label: "Instagram", href: "#" },
    { label: "YouTube", href: "#" },
  ];

  return (
    <footer className="relative z-10 border-t border-white/[0.04] py-14 px-6 text-center" style={{ background: "#0a1018" }}>
      <nav className="flex flex-wrap justify-center gap-6 mb-6">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="text-[#B8CCE2]/50 hover:text-[#B8CCE2] text-sm font-body transition-colors"
          >
            {link.label}
          </a>
        ))}
      </nav>
      <p className="text-[#B8CCE2]/30 text-sm font-body mb-6">
        &copy; 2026 Where the Giants Sleep
      </p>
      <p className="font-body italic text-sm text-[#7B9FCC]/40">
        Sleep well, dreamer.
      </p>
    </footer>
  );
}
