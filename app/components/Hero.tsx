export default function Hero() {
  return (
    <section className="relative z-10 min-h-screen flex flex-col items-center justify-center overflow-hidden px-4">
      {/* Moon */}
      <div
        className="absolute top-16 left-16 w-24 h-24 rounded-full md:w-32 md:h-32"
        style={{
          background: "radial-gradient(circle at 40% 40%, #E8EFF7, #B8CCE2 60%, #7B9FCC)",
          boxShadow: "0 0 60px 30px rgba(196,166,106,0.15), 0 0 120px 60px rgba(196,166,106,0.08)",
        }}
      />

      {/* Cloud shapes */}
      <div className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none">
        <div className="absolute bottom-0 left-[-10%] w-[60%] h-32 bg-[#1B2838]/60 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-[-5%] w-[50%] h-28 bg-[#2D4A6F]/40 rounded-full blur-3xl" />
        <div className="absolute bottom-4 left-[20%] w-[40%] h-24 bg-[#1B2838]/50 rounded-full blur-2xl" />
      </div>

      {/* Title */}
      <h1
        className="font-[var(--font-nunito)] font-black uppercase text-5xl md:text-7xl lg:text-8xl leading-[0.9] text-center text-white"
        style={{ fontFamily: "var(--font-nunito)", textShadow: "0 2px 4px rgba(0,0,0,0.3), 0 0 30px rgba(184,204,226,0.2), 0 0 60px rgba(123,159,204,0.1)" }}
      >
        <span className="block">WHERE</span>
        <span className="block">THE</span>
        <span className="block">GIANTS</span>
        <span className="block">SLEEP</span>
      </h1>

      {/* Tagline */}
      <p
        className="mt-6 text-xl md:text-2xl italic text-[#B8CCE2] text-center max-w-md"
        style={{ fontFamily: "var(--font-cormorant)" }}
      >
        Stories to drift off to, under a sky full of stars
      </p>

      {/* Buttons */}
      <div className="mt-10 flex flex-col sm:flex-row gap-4">
        <a href="#tiers" className="px-8 py-3 rounded-full bg-white/10 backdrop-blur border border-white/20 hover:bg-white/20 transition text-white text-center">
          Start Listening — Free
        </a>
        <a href="#tiers" className="px-8 py-3 rounded-full border border-white/30 hover:bg-white/10 transition text-white text-center">
          View Plans
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 animate-bounce-slow">
        <svg className="w-6 h-6 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
