function StarIcon() {
  return (
    <div className="w-12 h-12 rounded-full border border-[#B8CCE2]/20 flex items-center justify-center">
      <svg className="w-5 h-5 text-[#B8CCE2]" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2l2.09 6.26L20.18 9l-5 4.27L16.82 20 12 16.77 7.18 20l1.64-6.73L3.82 9l6.09-.74L12 2z" />
      </svg>
    </div>
  );
}

function MoonIcon() {
  return (
    <div className="w-12 h-12 rounded-full border border-[#7B9FCC]/30 flex items-center justify-center">
      <svg className="w-5 h-5 text-[#7B9FCC]" fill="currentColor" viewBox="0 0 24 24">
        <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
      </svg>
    </div>
  );
}

function GiantIcon() {
  return (
    <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ background: "radial-gradient(circle at 35% 35%, #F5EDD8, #C4A66A 70%, #8B7340)", boxShadow: "0 0 20px rgba(196,166,106,0.3)" }}>
      <svg className="w-6 h-6 text-[#1a2536]" fill="currentColor" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2m10-10h-2M4 12H2m15.07-7.07l-1.41 1.41M8.34 15.66l-1.41 1.41m12.14 0l-1.41-1.41M8.34 8.34L6.93 6.93" />
      </svg>
    </div>
  );
}

const tiers = [
  {
    name: "Drifter",
    tagline: "For the curious wanderer",
    price: "Free",
    priceDetail: "forever",
    accent: "#B8CCE2",
    icon: <StarIcon />,
    features: [
      "Access to all public episodes",
      "New episodes weekly",
      "Available on Apple Podcasts & Spotify",
    ],
    cta: "Start Listening",
    filled: false,
    badge: null,
    glow: false,
  },
  {
    name: "Dreamer",
    tagline: "For those who want to go deeper",
    price: "$5",
    priceDetail: "/ month",
    accent: "#7B9FCC",
    icon: <MoonIcon />,
    features: [
      "Everything in Drifter",
      "Early access — episodes 3 days before public",
      "Extended cuts (45+ min for restless nights)",
      "Ad-free listening",
      "Access to the Archive (bonus mini-episodes)",
    ],
    cta: "Become a Dreamer",
    filled: true,
    badge: "Most Popular",
    glow: false,
  },
  {
    name: "Giant",
    tagline: "For the ones who shape the clouds",
    price: "$15",
    priceDetail: "/ month",
    accent: "#C4A66A",
    icon: <GiantIcon />,
    features: [
      "Everything in Dreamer",
      "Submit a story theme — custom-made for you",
      "Your name in the credits of your episode",
      "Behind-the-scenes: the script & process",
      "Direct input on upcoming episode themes",
    ],
    cta: "Become a Giant",
    filled: true,
    badge: null,
    glow: true,
  },
];

export default function Tiers() {
  return (
    <section id="tiers" className="relative z-10 py-28 px-6" style={{ background: "rgba(13,21,32,0.98)" }}>
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white mb-4">
          Choose Your Rest
        </h2>
        <p className="font-body italic text-lg text-[#B8CCE2] mb-16">
          Every dreamer starts free. Go deeper when you&apos;re ready.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative rounded-2xl p-8 text-left transition-all duration-300 ${tier.glow ? "glow-gold" : "glow-periwinkle"}`}
              style={{
                background: "#141e2d",
                borderTop: `3px solid ${tier.accent}`,
                border: tier.glow ? `1px solid rgba(196,166,106,0.2)` : `1px solid rgba(255,255,255,0.05)`,
                borderTopWidth: "3px",
                borderTopColor: tier.accent,
              }}
            >
              {tier.badge && (
                <span
                  className="absolute -top-3.5 right-6 px-3.5 py-1 rounded-full text-xs font-display font-bold tracking-wide"
                  style={{ background: tier.accent, color: "#141e2d" }}
                >
                  {tier.badge}
                </span>
              )}

              <div className="mb-5">{tier.icon}</div>

              <h3 className="font-display font-bold text-xl text-white mb-1">
                {tier.name}
              </h3>
              <p className="font-body italic text-sm text-[#B8CCE2]/80 mb-5">
                {tier.tagline}
              </p>

              <div className="flex items-baseline gap-1 mb-7">
                <span className="font-display font-black text-4xl" style={{ color: tier.accent }}>
                  {tier.price}
                </span>
                <span className="text-sm text-[#B8CCE2]/60 font-body">{tier.priceDetail}</span>
              </div>

              <ul className="space-y-3 mb-8">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <span className="mt-0.5 flex-shrink-0" style={{ color: tier.accent }}>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <span className="text-[#B8CCE2]">{f}</span>
                  </li>
                ))}
              </ul>

              <button
                className="w-full py-3.5 rounded-full font-display font-bold text-sm tracking-wide transition-all duration-200"
                style={
                  tier.filled
                    ? { background: tier.accent, color: "#141e2d" }
                    : { border: `1.5px solid ${tier.accent}40`, color: tier.accent }
                }
              >
                {tier.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
