export default function Tiers() {
  const tiers = [
    {
      name: "Drifter", price: "Free", accent: "#B8CCE2", icon: "⭐",
      features: ["Weekly episodes", "Standard audio", "Community access"],
      cta: "Start Free", filled: false, badge: null,
    },
    {
      name: "Dreamer", price: "$5/mo", accent: "#7B9FCC", icon: "🌙",
      features: ["Everything in Drifter", "Bonus episodes", "Extended cuts", "Early access"],
      cta: "Become a Dreamer", filled: true, badge: "Most Popular",
    },
    {
      name: "Giant", price: "$15/mo", accent: "#C4A66A", icon: "🔮",
      features: ["Everything in Dreamer", "Behind-the-scenes", "Choose-your-story votes", "Name in credits", "Private Discord"],
      cta: "Join the Giants", filled: true, badge: null,
    },
  ];

  return (
    <section id="tiers" className="relative z-10 bg-[#0d1520]/90 py-24 px-4">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-black text-white mb-4" style={{ fontFamily: "var(--font-nunito)" }}>
          Choose Your Rest
        </h2>
        <p className="text-[#B8CCE2] text-lg mb-16 italic" style={{ fontFamily: "var(--font-cormorant)" }}>
          Every dreamer starts free. Go deeper when you&apos;re ready.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className="relative bg-[#1a2536]/80 backdrop-blur rounded-2xl p-8 text-left"
              style={{ borderTop: `4px solid ${tier.accent}`, boxShadow: tier.name === "Giant" ? `0 0 30px ${tier.accent}20` : undefined }}
            >
              {tier.badge && (
                <span className="absolute -top-3 right-6 px-3 py-1 rounded-full text-xs font-bold" style={{ background: tier.accent, color: "#1a2536" }}>
                  {tier.badge}
                </span>
              )}
              <span className="text-3xl">{tier.icon}</span>
              <h3 className="text-2xl font-bold text-white mt-3 mb-1" style={{ fontFamily: "var(--font-nunito)" }}>{tier.name}</h3>
              <p className="text-3xl font-black text-white mb-6" style={{ color: tier.accent }}>{tier.price}</p>
              <ul className="space-y-3 mb-8">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[#B8CCE2]/80 text-sm">
                    <span style={{ color: tier.accent }}>✓</span> {f}
                  </li>
                ))}
              </ul>
              <button
                className="w-full py-3 rounded-full font-semibold transition"
                style={
                  tier.filled
                    ? { background: tier.accent, color: "#1a2536" }
                    : { border: `1px solid ${tier.accent}`, color: tier.accent }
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
