import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkles, CheckCircle, Apple } from "lucide-react";
import { RevealSection, SectionLabel, ParticleBackground } from "../components/UIHelpers";
import { TIERS, ONBOARDING, FEATURE_COUNTS } from "../data/features";
import { PLAY_STORE_URL, APP_STORE_URL } from "../config/appLinks";

export default function FeaturesPage() {
  const [activeTier, setActiveTier] = useState("all");

  const visibleTiers = useMemo(
    () => (activeTier === "all" ? TIERS : TIERS.filter((t) => t.id === activeTier)),
    [activeTier]
  );

  return (
    <div className="bg-[#0a0e1a] pt-20" data-testid="features-page">
      {/* HERO */}
      <section className="relative pt-16 sm:pt-28 pb-12 sm:pb-20 overflow-hidden neon-grid">
        <ParticleBackground />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-[#4ade80]/5 blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#3b82f6]/5 blur-[120px] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-12 text-center relative z-10">
          <RevealSection>
            <SectionLabel text={`${FEATURE_COUNTS.total} Features in One App`} />
            <h1 className="font-['Unbounded'] font-black text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.1] mb-5">
              Everything{" "}
              <span className="text-[#4ade80]" style={{ textShadow: "0 0 30px rgba(74,222,128,0.6)" }}>
                NEXRYDE
              </span>{" "}
              Does
            </h1>
            <p className="text-gray-300 font-['Chivo'] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              {FEATURE_COUNTS.total} carefully-built features across{" "}
              <strong className="text-white">{TIERS.length} tiers</strong> —
              from ride booking to a full in-app bank, plus {" "}
              <strong className="text-[#4ade80]">20 Free Trips</strong> for every new driver.
            </p>
          </RevealSection>

          {/* Tier summary counters */}
          <RevealSection delay={0.15}>
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 max-w-4xl mx-auto">
              {TIERS.map((t, i) => (
                <a
                  key={t.id}
                  href={`#tier-${t.id}`}
                  onClick={() => setActiveTier("all")}
                  data-testid={`tier-chip-${t.id}`}
                  className="group bg-[#0d1426] border border-white/5 hover:border-white/20 rounded-xl px-4 py-3 text-center transition-all duration-200"
                  style={{
                    transition: "border-color 0.2s, box-shadow 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = `${t.color}60`;
                    e.currentTarget.style.boxShadow = `0 0 18px ${t.color}22`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.05)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <div
                    className="font-['Unbounded'] font-black text-2xl leading-none mb-1"
                    style={{ color: t.color, textShadow: `0 0 14px ${t.color}55` }}
                  >
                    {t.features.length}
                  </div>
                  <div className="text-[10px] uppercase tracking-widest text-gray-400 font-['Chivo'] font-bold">
                    {t.short}
                  </div>
                </a>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* 20 Free Trips banner */}
      <section className="relative py-12 sm:py-20 bg-[#060a14] border-y border-[#4ade80]/20 overflow-hidden" data-testid="free-trips-banner">
        <div className="absolute inset-0 neon-grid opacity-40" />
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 rounded-full bg-[#4ade80]/8 blur-[120px] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <RevealSection className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 text-xs tracking-[0.25em] uppercase font-bold text-[#4ade80] mb-4 font-['Chivo'] border border-[#4ade80]/30 rounded-full px-4 py-1">
                <Sparkles size={12} /> New Driver Onboarding
              </span>
              <h2 className="font-['Unbounded'] font-black text-3xl sm:text-4xl lg:text-5xl text-white leading-tight mb-5">
                <span className="text-[#4ade80]" style={{ textShadow: "0 0 28px rgba(74,222,128,0.6)" }}>
                  20 Free Trips.
                </span>
                <br />
                Zero Commission.
              </h2>
              <p className="text-gray-300 font-['Chivo'] text-base sm:text-lg mb-6 leading-relaxed">
                {ONBOARDING.tagline} New drivers complete their first 20 trips 100% commission-free.
                Didn't finish them? Get an automatic 7-day extension.
              </p>
              <ul className="space-y-3 mb-6">
                {ONBOARDING.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-200 font-['Chivo']">
                    <CheckCircle size={16} className="text-[#4ade80] flex-shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="onboarding-cta-btn"
                className="inline-flex items-center gap-2 bg-[#4ade80] hover:bg-[#22c55e] text-[#0a0e1a] font-black font-['Unbounded'] text-xs py-3.5 px-8 rounded-full transition-all duration-300 hover:shadow-[0_0_25px_rgba(74,222,128,0.5)]"
              >
                Start Driving <ArrowRight size={14} />
              </a>
            </RevealSection>

            {/* Phases */}
            <RevealSection className="lg:col-span-6" delay={0.2}>
              <div className="space-y-3">
                {ONBOARDING.phases.map((p, i) => (
                  <div
                    key={i}
                    data-testid={`phase-card-${i}`}
                    className="group bg-[#0d1426] border border-white/5 hover:border-[#4ade80]/40 rounded-2xl p-5 transition-all"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-[10px] font-black font-['Unbounded'] tracking-widest uppercase text-[#0a0e1a] bg-[#4ade80] px-2.5 py-1 rounded-full">
                        {p.step}
                      </span>
                      <h3 className="font-['Unbounded'] font-bold text-white text-base">
                        {p.title}
                      </h3>
                    </div>
                    <p className="text-sm text-gray-400 font-['Chivo'] leading-relaxed">{p.desc}</p>
                  </div>
                ))}
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* FILTER BAR */}
      <section className="py-5 sm:py-10 border-b border-white/5 sticky top-16 sm:top-20 z-30 bg-[#0a0e1a]/80 backdrop-blur-lg">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none" data-testid="tier-filter">
            <button
              onClick={() => setActiveTier("all")}
              data-testid="tier-filter-all"
              className={`whitespace-nowrap text-xs font-['Chivo'] font-bold px-4 py-3 rounded-full border transition-all ${
                activeTier === "all"
                  ? "bg-[#4ade80] text-[#0a0e1a] border-[#4ade80]"
                  : "bg-transparent text-gray-300 border-white/10 hover:border-white/30"
              }`}
            >
              All · {FEATURE_COUNTS.total}
            </button>
            {TIERS.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTier(t.id)}
                data-testid={`tier-filter-${t.id}`}
                className={`whitespace-nowrap text-xs font-['Chivo'] font-bold px-4 py-3 rounded-full border transition-all ${
                  activeTier === t.id
                    ? "text-[#0a0e1a]"
                    : "bg-transparent text-gray-300 border-white/10 hover:border-white/30"
                }`}
                style={
                  activeTier === t.id
                    ? { backgroundColor: t.color, borderColor: t.color }
                    : {}
                }
              >
                {t.short} · {t.features.length}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ALL TIERS */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTier}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
        >
          {visibleTiers.map((tier, tIdx) => {
            const Icon = tier.icon;
            return (
              <section
                key={tier.id}
                id={`tier-${tier.id}`}
                data-testid={`tier-section-${tier.id}`}
                className={`py-12 sm:py-20 ${tIdx % 2 === 0 ? "bg-[#0a0e1a]" : "bg-[#060a14]"}`}
              >
                <div className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-12">
                  {/* Tier header */}
                  <RevealSection>
                    <div className="flex flex-col sm:flex-row sm:items-end gap-5 sm:justify-between mb-10">
                      <div>
                        <div className="flex items-center gap-3 mb-3">
                          <div
                            className="w-11 h-11 rounded-xl flex items-center justify-center"
                            style={{ backgroundColor: `${tier.color}18`, border: `1px solid ${tier.color}40` }}
                          >
                            <Icon size={20} style={{ color: tier.color }} />
                          </div>
                          <span
                            className="text-xs tracking-[0.25em] uppercase font-bold font-['Chivo']"
                            style={{ color: tier.color }}
                          >
                            Tier {TIERS.findIndex((t) => t.id === tier.id) + 1} · {tier.features.length} features
                          </span>
                        </div>
                        <h2 className="font-['Unbounded'] font-black text-2xl sm:text-3xl text-white leading-tight">
                          {tier.label}
                        </h2>
                        <p className="text-gray-400 font-['Chivo'] mt-2 max-w-xl">{tier.desc}</p>
                      </div>
                    </div>
                  </RevealSection>

                  {/* Features grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {tier.features.map((feat, i) => {
                      const FIcon = feat.icon;
                      return (
                        <RevealSection key={i} delay={i * 0.04}>
                          <div
                            data-testid={`feature-${tier.id}-${i}`}
                            className="group relative bg-[#0d1426] border border-white/5 rounded-2xl p-5 h-full transition-all duration-300"
                            onMouseEnter={(e) => {
                              e.currentTarget.style.borderColor = `${tier.color}55`;
                              e.currentTarget.style.boxShadow = `0 0 22px ${tier.color}15`;
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.borderColor = "rgba(255,255,255,0.05)";
                              e.currentTarget.style.boxShadow = "none";
                            }}
                          >
                            <div className="flex items-start gap-3">
                              <div
                                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                                style={{ backgroundColor: `${tier.color}15` }}
                              >
                                <FIcon size={18} style={{ color: tier.color }} />
                              </div>
                              <div className="flex-1 min-w-0">
                                <h3 className="font-['Unbounded'] font-bold text-white text-sm mb-1.5 leading-snug">
                                  {feat.title}
                                </h3>
                                <p className="text-xs text-gray-400 font-['Chivo'] leading-relaxed">
                                  {feat.desc}
                                </p>
                              </div>
                            </div>
                          </div>
                        </RevealSection>
                      );
                    })}
                  </div>
                </div>
              </section>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* BOTTOM CTA */}
      <section className="relative py-14 sm:py-24 overflow-hidden neon-grid" data-testid="features-bottom-cta">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#4ade80]/5 blur-[120px] pointer-events-none" />
        <div className="max-w-3xl mx-auto px-4 sm:px-8 text-center relative z-10">
          <RevealSection>
            <SectionLabel text="Install Now" />
            <h2 className="font-['Unbounded'] font-black text-3xl sm:text-4xl text-white mb-4">
              {FEATURE_COUNTS.total} features. One app. Your Nigeria.
            </h2>
            <p className="text-gray-300 font-['Chivo'] mb-8">
              Available nationwide on Google Play and the App Store.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="features-playstore-btn"
                className="inline-flex items-center gap-3 bg-[#4ade80] hover:bg-[#22c55e] text-[#0a0e1a] font-black font-['Unbounded'] text-sm py-4 px-10 rounded-full transition-all duration-300 hover:shadow-[0_0_40px_rgba(74,222,128,0.6)] active:scale-95"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M3.18 23.76c.3.17.65.17.96 0L16.5 16.5 12.5 12.5 3.18 23.76z"/><path d="M20.84 10.19a1.5 1.5 0 000-2.38L17.5 5.92l-4.5 4.5 4.5 4.5 3.34-1.89c.32-.18.5-.52.5-.84z"/><path d="M2.48.24a1.5 1.5 0 00-.48 1.14v21.24c0 .44.17.84.48 1.14L12.5 13.5 2.48.24z"/><path d="M3.18.24L12.5 9.5l4-4L4.14.07a1 1 0 00-.96.17z"/></svg>
                Download on Play Store
              </a>
              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="features-appstore-btn"
                className="inline-flex items-center gap-3 bg-transparent border border-white/20 hover:border-[#4ade80] text-white font-black font-['Unbounded'] text-sm py-4 px-10 rounded-full transition-all duration-300 hover:shadow-[0_0_30px_rgba(74,222,128,0.3)] active:scale-95"
              >
                <Apple size={18} />
                Download on App Store
              </a>
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
