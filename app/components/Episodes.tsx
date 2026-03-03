const episodes = [
  {
    num: 1,
    title: "The Cloud Kingdom",
    desc: "Float through the Marshmallow Marsh, drift beneath the Spindlewind Archway, and return a lost cloud to the Cloud King.",
    duration: "~35 min",
  },
  {
    num: 2,
    title: "Adrift",
    desc: "Float weightlessly through the cosmos — past humming planets, slow-motion meteor showers, and the ancient light of dying stars.",
    duration: "~35 min",
  },
];

export default function Episodes() {
  return (
    <section className="relative z-10 py-28 px-6" style={{ background: "rgba(13,21,32,0.97)" }}>
      <div className="max-w-4xl mx-auto">
        <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white mb-4 text-center">
          Recent Episodes
        </h2>
        <p className="font-body italic text-lg text-[#B8CCE2] mb-14 text-center">
          New stories every week
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {episodes.map((ep) => (
            <div
              key={ep.num}
              className="bg-[#141e2d] border border-white/[0.06] rounded-2xl p-7 hover:border-[#7B9FCC]/25 glow-periwinkle transition-all duration-300"
            >
              <span className="inline-block px-3 py-1 rounded-full bg-[#7B9FCC]/15 text-[#7B9FCC] text-xs font-display font-bold tracking-wide mb-4">
                Episode {ep.num}
              </span>
              <h3 className="font-display font-bold text-xl text-white mb-3">
                {ep.title}
              </h3>
              <p className="font-body text-[#B8CCE2]/90 text-base leading-relaxed mb-6">
                {ep.desc}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#7B9FCC]/70 font-body">{ep.duration}</span>
                <button className="px-5 py-2 rounded-full border border-[#7B9FCC]/30 text-[#7B9FCC] text-sm font-display font-bold hover:bg-[#7B9FCC]/10 transition-all">
                  Listen
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
