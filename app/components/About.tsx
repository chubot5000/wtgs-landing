export default function About() {
  return (
    <section className="relative z-10 py-28 px-6" style={{ background: "linear-gradient(180deg, rgba(13,21,32,0.95) 0%, rgba(13,21,32,0.98) 100%)" }}>
      {/* Cloud divider */}
      <div className="absolute top-0 left-0 right-0 h-24 pointer-events-none -translate-y-1/2">
        <div className="absolute left-[5%] w-[55%] h-20 bg-[#0d1520]/80 rounded-full blur-[50px]" />
        <div className="absolute right-[8%] w-[40%] h-16 bg-[#0d1520]/70 rounded-full blur-[40px]" />
      </div>

      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white mb-4">
          Drift Into Story
        </h2>
        <p className="font-body italic text-lg text-[#B8CCE2] mb-20">
          More than a podcast — a nightly ritual
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Feature 1 */}
          <div className="flex flex-col items-center">
            <div className="w-14 h-14 rounded-full border border-[#7B9FCC]/30 flex items-center justify-center mb-5">
              <svg className="w-6 h-6 text-[#7B9FCC]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2m6-2a10 10 0 11-20 0 10 10 0 0120 0z" />
              </svg>
            </div>
            <h3 className="font-display font-bold text-lg text-white mb-3">Research-Backed Wind-Down</h3>
            <p className="font-body text-[#B8CCE2] text-base leading-relaxed">
              Each episode opens with 10 minutes of guided breathing, body scans, and progressive muscle relaxation — techniques proven to prepare your body for sleep.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="flex flex-col items-center">
            <div className="w-14 h-14 rounded-full border border-[#7B9FCC]/30 flex items-center justify-center mb-5">
              <svg className="w-6 h-6 text-[#7B9FCC]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
              </svg>
            </div>
            <h3 className="font-display font-bold text-lg text-white mb-3">Immersive Second-Person Stories</h3>
            <p className="font-body text-[#B8CCE2] text-base leading-relaxed">
              You are the protagonist. Wander through cloud kingdoms, float through deep space, explore ancient libraries. The worlds are vast, vivid, and impossibly calm.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="flex flex-col items-center">
            <div className="w-14 h-14 rounded-full border border-[#7B9FCC]/30 flex items-center justify-center mb-5">
              <svg className="w-6 h-6 text-[#7B9FCC]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
              </svg>
            </div>
            <h3 className="font-display font-bold text-lg text-white mb-3">Narrated by Everett Rain</h3>
            <p className="font-body text-[#B8CCE2] text-base leading-relaxed">
              Warm, unhurried, and gently scientific — a voice that makes the universe feel like a safe place to close your eyes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
