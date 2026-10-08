import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Bell, ArrowRight, CheckCircle, ShieldAlert, UserCheck } from "lucide-react";
import { RevealSection, SectionLabel, ParticleBackground } from "../components/UIHelpers";
import { TIERS } from "../data/features";

// Pull the exact Safety (12) and Security (5) tiers from the canonical catalog.
const SAFETY_TIER = TIERS.find((t) => t.id === "safety");
const SECURITY_TIER = TIERS.find((t) => t.id === "security");
const EMERGENCY_TIER = TIERS.find((t) => t.id === "emergency");

const commitments = [
  "Every driver is identity-verified with government ID before their first trip",
  "Biometric Trip Lock — fingerprint or face required to start every ride",
  "Real-time GPS tracking on every active trip, available to you & emergency contacts",
  "Silent Danger Mode & Panic Shake for emergencies without alerting an attacker",
  "Black Box Recording on every trip for evidence and dispute resolution",
  "Black Shield legal protection for drivers against false accusations",
  "24/7 human safety team ready to respond to any SOS alert",
];

export default function SafetyPage() {
  return (
    <div className="bg-[#0a0e1a] pt-20" data-testid="safety-page">
      {/* Hero */}
      <section className="relative pt-20 sm:pt-32 pb-10 sm:pb-16 overflow-hidden neon-grid">
        <ParticleBackground />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#ef4444]/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-[#3b82f6]/5 blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-center">
          <RevealSection>
            <SectionLabel text="21 Built-In Safeguards" />
            <h1 className="font-['Unbounded'] font-black text-4xl sm:text-5xl lg:text-6xl text-white mb-5 leading-tight">
              Your Safety Is{" "}
              <span className="text-[#ef4444]" style={{ textShadow: "0 0 30px rgba(239,68,68,0.55)" }}>
                Non-Negotiable
              </span>
            </h1>
            <p className="text-gray-300 font-['Chivo'] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              <strong className="text-white">{SAFETY_TIER.features.length} safety features</strong>,{" "}
              <strong className="text-white">{SECURITY_TIER.features.length} security layers</strong>,{" "}
              and <strong className="text-white">{EMERGENCY_TIER.features.length} emergency tools</strong> —
              every one engineered to protect riders and drivers on every single trip.
            </p>
          </RevealSection>
        </div>
      </section>

      {/* 12 Safety Features */}
      <section className="py-14 sm:py-24" data-testid="safety-features">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <RevealSection>
            <div className="text-center mb-14">
              <SectionLabel text={`${SAFETY_TIER.features.length} Safety Features`} />
              <h2 className="font-['Unbounded'] font-bold text-2xl sm:text-3xl text-white">
                Built-In Protection, Every Trip
              </h2>
              <p className="text-gray-400 font-['Chivo'] max-w-xl mx-auto mt-3 text-sm">
                {SAFETY_TIER.desc}
              </p>
            </div>
          </RevealSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {SAFETY_TIER.features.map((feat, i) => {
              const Icon = feat.icon;
              return (
                <RevealSection key={i} delay={i * 0.04}>
                  <div
                    data-testid={`safety-feature-${i}`}
                    className="bg-[#0d1426] border border-white/5 hover:border-[#ef4444]/40 rounded-2xl p-5 transition-all duration-300 group h-full"
                    onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 0 22px rgba(239,68,68,0.12)")}
                    onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: "rgba(239,68,68,0.12)" }}
                      >
                        <Icon size={18} style={{ color: "#ef4444" }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-['Unbounded'] font-bold text-sm text-white mb-1.5 leading-snug">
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

      {/* SOS Highlight */}
      <section className="py-14 sm:py-24 bg-[#060a14]" data-testid="sos-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <RevealSection className="lg:col-span-6">
              <div className="relative flex items-center justify-center py-8 sm:py-16">
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-red-500/10 animate-ping" style={{ animationDuration: "2s" }} />
                  <div className="absolute inset-[-20px] rounded-full border-2 border-red-500/20 animate-pulse" />
                  <div
                    data-testid="sos-button-visual"
                    className="relative w-40 h-40 rounded-full bg-gradient-to-br from-red-600 to-red-800 flex flex-col items-center justify-center shadow-[0_0_60px_rgba(239,68,68,0.4)] border-4 border-red-500/40 cursor-default"
                  >
                    <ShieldAlert size={36} className="text-white mb-2" />
                    <span className="font-['Unbounded'] font-black text-white text-xl tracking-wider">SOS</span>
                    <span className="text-red-200 text-xs font-['Chivo'] mt-1">Emergency Alert</span>
                  </div>
                </div>
              </div>
            </RevealSection>
            <RevealSection className="lg:col-span-6" delay={0.2}>
              <span className="inline-block text-xs tracking-[0.25em] uppercase font-bold text-red-400 mb-3 font-['Chivo']">Emergency Tools</span>
              <h2 className="font-['Unbounded'] font-bold text-2xl sm:text-3xl text-white mb-4">
                Help Is Always One Tap Away
              </h2>
              <p className="text-gray-400 font-['Chivo'] leading-relaxed mb-6">
                NEXRYDE's SOS button, Silent Danger Mode, and Panic Shake are accessible on every
                active trip. One tap — or a simple shake — instantly alerts our 24/7 safety team,
                your emergency contacts, and even the police with your precise live location.
              </p>
              <ul className="space-y-3">
                {EMERGENCY_TIER.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-300 font-['Chivo']">
                    <CheckCircle size={16} className="text-red-400 flex-shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">{f.title}</strong> — {f.desc}
                    </span>
                  </li>
                ))}
              </ul>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* 5 Security & Verification */}
      <section className="py-14 sm:py-24" data-testid="security-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <RevealSection>
            <div className="text-center mb-14">
              <SectionLabel text={`${SECURITY_TIER.features.length} Security Layers`} />
              <h2 className="font-['Unbounded'] font-bold text-2xl sm:text-3xl text-white">
                Verified Drivers. Verified Vehicles. Encrypted Everything.
              </h2>
            </div>
          </RevealSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {SECURITY_TIER.features.map((feat, i) => {
              const Icon = feat.icon;
              return (
                <RevealSection key={i} delay={i * 0.05}>
                  <div
                    data-testid={`security-feature-${i}`}
                    className="bg-[#0d1426] border border-white/5 hover:border-[#3b82f6]/40 rounded-2xl p-5 transition-all duration-300 h-full text-center"
                  >
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-[#3b82f6]/10 mx-auto mb-3">
                      <Icon size={20} className="text-[#3b82f6]" />
                    </div>
                    <h3 className="font-['Unbounded'] font-bold text-sm text-white mb-1.5">
                      {feat.title}
                    </h3>
                    <p className="text-xs text-gray-400 font-['Chivo'] leading-relaxed">{feat.desc}</p>
                  </div>
                </RevealSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Commitment */}
      <section className="py-14 sm:py-24 bg-[#060a14]" data-testid="safety-commitment">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 lg:px-12">
          <RevealSection>
            <div className="text-center mb-12">
              <SectionLabel text="Our Commitment" />
              <h2 className="font-['Unbounded'] font-bold text-2xl sm:text-3xl text-white">
                What We Promise Every Rider & Driver
              </h2>
            </div>
          </RevealSection>
          <div className="bg-[#0d1426] border border-[#3b82f6]/20 rounded-2xl p-8 sm:p-12" data-testid="commitment-card">
            <ul className="space-y-4">
              {commitments.map((item, i) => (
                <RevealSection key={i} delay={i * 0.08}>
                  <li className="flex items-start gap-4 pb-4 border-b border-white/5 last:border-0 last:pb-0">
                    <div className="w-6 h-6 rounded-full bg-[#3b82f6]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle size={14} className="text-[#3b82f6]" />
                    </div>
                    <p className="text-gray-300 font-['Chivo'] text-sm sm:text-base leading-relaxed">{item}</p>
                  </li>
                </RevealSection>
              ))}
            </ul>
          </div>
          <RevealSection delay={0.3}>
            <div className="text-center mt-10 flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/features"
                data-testid="safety-features-cta"
                className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-[#3b82f6] text-[#3b82f6] hover:bg-[#3b82f6]/10 font-bold font-['Unbounded'] text-xs py-3 px-7 rounded-full transition-all"
              >
                All 62 Features <ArrowRight size={14} />
              </Link>
              <Link
                to="/contact"
                data-testid="safety-contact-btn"
                className="inline-flex items-center justify-center gap-2 bg-[#3b82f6] hover:bg-[#2563eb] text-white font-black font-['Unbounded'] text-xs py-3 px-7 rounded-full transition-all duration-300 hover:shadow-[0_0_25px_rgba(59,130,246,0.4)]"
              >
                Report a Safety Issue <ArrowRight size={14} />
              </Link>
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
