export default function About() {
  const features = [
    { icon: "🌙", title: "Gentle Narration", desc: "A warm voice guides you through enchanting tales designed to ease your mind into sleep." },
    { icon: "🎵", title: "Layered Soundscapes", desc: "Rain, distant thunder, crackling fires — ambient textures woven beneath every story." },
    { icon: "✨", title: "New Episodes Weekly", desc: "Fresh stories every week so bedtime never gets old. Fall asleep to something new." },
  ];

  return (
    <section className="relative z-10 bg-[#0d1520]/90 py-24 px-4">
      {/* Cloud divider */}
      <div className="absolute top-0 left-0 right-0 h-20 pointer-events-none -translate-y-1/2">
        <div className="absolute left-[10%] w-[50%] h-16 bg-[#1B2838]/60 rounded-full blur-3xl" />
        <div className="absolute right-[5%] w-[40%] h-14 bg-[#2D4A6F]/40 rounded-full blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-black text-white mb-4" style={{ fontFamily: "var(--font-nunito)" }}>
          Drift Into Story
        </h2>
        <p className="text-[#B8CCE2] text-lg mb-16 italic" style={{ fontFamily: "var(--font-cormorant)" }}>
          More than a podcast — a nightly ritual
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {features.map((f) => (
            <div key={f.title} className="flex flex-col items-center">
              <span className="text-4xl mb-4">{f.icon}</span>
              <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: "var(--font-nunito)" }}>{f.title}</h3>
              <p className="text-[#B8CCE2]/80 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
