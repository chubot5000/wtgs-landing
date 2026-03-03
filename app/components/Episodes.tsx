export default function Episodes() {
  const episodes = [
    { num: 12, title: "The Lighthouse at the Edge of Dreams", desc: "A lone keeper tends a lighthouse whose beam reaches not across the sea, but into the realm of sleep itself.", duration: "42 min" },
    { num: 11, title: "The Library of Forgotten Lullabies", desc: "Deep beneath an ancient city lies a library where every lullaby ever sung is preserved in glowing jars.", duration: "38 min" },
  ];

  return (
    <section className="relative z-10 bg-[#0d1520]/90 py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-black text-white mb-12 text-center" style={{ fontFamily: "var(--font-nunito)" }}>
          Recent Episodes
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {episodes.map((ep) => (
            <div key={ep.num} className="bg-[#1a2536] border border-white/5 rounded-2xl p-8 hover:border-[#7B9FCC]/30 hover:shadow-lg transition-all duration-300">
              <span className="inline-block px-3 py-1 rounded-full bg-[#7B9FCC]/20 text-[#7B9FCC] text-sm font-semibold mb-4">
                Episode {ep.num}
              </span>
              <h3 className="text-xl font-bold text-white mb-3" style={{ fontFamily: "var(--font-nunito)" }}>{ep.title}</h3>
              <p className="text-[#B8CCE2]/70 mb-6 leading-relaxed">{ep.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#B8CCE2]/50">{ep.duration}</span>
                <button className="px-5 py-2 rounded-full border border-[#7B9FCC]/40 text-[#7B9FCC] text-sm hover:bg-[#7B9FCC]/10 transition">
                  Listen Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
