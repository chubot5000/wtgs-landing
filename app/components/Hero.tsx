export default function Hero() {
  return (
    <section className="relative z-10 min-h-screen flex flex-col items-center justify-center overflow-hidden px-6">
      {/* Moon */}
      <div
        className="absolute top-12 left-12 w-20 h-20 rounded-full opacity-80 md:top-16 md:left-20 md:w-28 md:h-28"
        style={{
          background: "radial-gradient(circle at 35% 35%, #F5EDD8 0%, #C4A66A 70%, #8B7340 100%)",
          boxShadow: "0 0 40px 15px rgba(196,166,106,0.2), 0 0 100px 40px rgba(196,166,106,0.08)",
        }}
      />

      {/* Cloud shapes at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none">
        <div className="absolute bottom-[-20px] left-[-10%] w-[65%] h-36 bg-[#0d1520]/70 rounded-full blur-[60px]" />
        <div className="absolute bottom-[-10px] right-[-8%] w-[55%] h-32 bg-[#0d1520]/60 rounded-full blur-[50px]" />
      </div>

      {/* Title */}
      <h1 className="font-display font-black uppercase text-5xl sm:text-6xl md:text-7xl lg:text-[7rem] leading-[0.88] text-center text-white text-pillow tracking-tight">
        <span className="block">Where</span>
        <span className="block">The</span>
        <span className="block">Giants</span>
        <span className="block">Sleep</span>
      </h1>

      {/* Tagline */}
      <p className="font-body italic text-lg sm:text-xl md:text-2xl text-[#B8CCE2] text-center max-w-lg mt-8">
        Soft tales to help you drift into deep, peaceful sleep.
      </p>

      {/* Buttons */}
      <div className="mt-10 flex flex-col sm:flex-row gap-4">
        <a
          href="#tiers"
          className="px-8 py-3.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all text-white text-center font-display font-bold text-sm tracking-wide"
        >
          Start Listening — Free
        </a>
        <a
          href="#tiers"
          className="px-8 py-3.5 rounded-full border border-white/25 hover:bg-white/10 transition-all text-white/80 hover:text-white text-center font-display font-bold text-sm tracking-wide"
        >
          View Plans
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 animate-bounce-slow opacity-40">
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
