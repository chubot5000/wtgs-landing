export default function Footer() {
  return (
    <footer className="relative z-10 bg-[#0d1520] border-t border-white/5 py-12 px-4 text-center">
      <p className="text-[#B8CCE2]/60 text-sm mb-4">
        <a href="#" className="hover:text-white transition mx-3">Apple Podcasts</a>
        <a href="#" className="hover:text-white transition mx-3">Spotify</a>
        <a href="#" className="hover:text-white transition mx-3">Patreon</a>
        <a href="#" className="hover:text-white transition mx-3">Instagram</a>
      </p>
      <p className="text-[#B8CCE2]/40 text-sm">© 2026 Where the Giants Sleep. All rights reserved.</p>
      <p className="text-[#7B9FCC]/50 text-sm mt-4 italic" style={{ fontFamily: "var(--font-cormorant)" }}>
        Sleep well, dreamer.
      </p>
    </footer>
  );
}
