import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Shield, AlertCircle, Navigation, Phone, UserCheck,
  Eye, Lock, Bell, ArrowRight, CheckCircle
} from "lucide-react";
import { RevealSection, SectionLabel, ParticleBackground } from "../components/UIHelpers";

const safetyFeatures = [
  {
    icon: AlertCircle,
    title: "Emergency SOS",
    desc: "One-tap SOS alert sends your location to emergency contacts and our safety team instantly.",
    color: "#ef4444",
  },
  {
    icon: UserCheck,
    title: "Driver Verification",
    desc: "Every NEXRYDE driver undergoes a thorough verification process including license and background checks.",
    color: "#4ade80",
  },
  {
    icon: Navigation,
    title: "Live Trip Tracking",
    desc: "Your trip route and driver location are tracked in real-time throughout your journey.",
    color: "#3b82f6",
  },
  {
    icon: Eye,
    title: "Trip Sharing",
    desc: "Share your live trip details — including driver info and route — with trusted contacts.",
    color: "#4ade80",
  },
  {
    icon: Phone,
    title: "In-App Communication",
    desc: "Call or message your driver directly in the app without revealing personal phone numbers.",
    color: "#3b82f6",
  },
  {
    icon: Lock,
    title: "Secure Payments",
    desc: "All payment methods are secured and verified. No unauthorized transactions, ever.",
    color: "#4ade80",
  },
  {
    icon: Bell,
    title: "Trip Notifications",
    desc: "Get notified at every trip milestone — driver accepted, driver arriving, trip started, trip completed.",
    color: "#3b82f6",
  },
  {
    icon: CheckCircle,
    title: "24/7 Support Access",
    desc: "Our support team is accessible through the app at any time for safety concerns or trip issues.",
    color: "#4ade80",
  },
];

const commitments = [
  "Every driver is identity verified before their first trip",
  "Real-time GPS tracking on all active trips",
  "Emergency SOS visible on every active trip screen",
  "In-app calling protects both rider and driver privacy",
  "Trip sharing for loved ones' peace of mind",
  "Round-the-clock safety support team",
];

export default function SafetyPage() {
  return (
    <div className="bg-[#0a0e1a] pt-20" data-testid="safety-page">
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden neon-grid">
        <ParticleBackground />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#3b82f6]/5 blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-center">
          <RevealSection>
            <SectionLabel text="Safety First" />
            <h1 className="font-['Unbounded'] font-black text-4xl sm:text-5xl lg:text-6xl text-white mb-5 leading-tight">
              Your Safety Is{" "}
              <span className="text-[#3b82f6]" style={{ textShadow: "0 0 30px rgba(59,130,246,0.6)" }}>
                Our Priority
              </span>
            </h1>
            <p className="text-gray-300 font-['Chivo'] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              NEXRYDE is built with safety at its core. Every feature is designed to protect riders and drivers, giving you peace of mind on every trip.
            </p>
          </RevealSection>
        </div>
      </section>

      {/* Safety Features Grid */}
      <section className="py-24" data-testid="safety-features">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <RevealSection>
            <div className="text-center mb-16">
              <SectionLabel text="Safety Features" />
              <h2 className="font-['Unbounded'] font-bold text-2xl sm:text-3xl text-white">
                Built-In Protection, Every Trip
              </h2>
            </div>
          </RevealSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {safetyFeatures.map((feat, i) => (
              <RevealSection key={i} delay={i * 0.07}>
                <div
                  data-testid={`safety-feature-${i}`}
                  className="bg-[#0d1426] border border-white/5 hover:border-[#3b82f6]/40 rounded-2xl p-6 transition-all duration-300 group h-full"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: `${feat.color}15`, border: `1px solid ${feat.color}30` }}
                  >
                    <feat.icon size={22} style={{ color: feat.color }} />
                  </div>
                  <h3 className="font-['Unbounded'] font-bold text-sm text-white mb-2">{feat.title}</h3>
                  <p className="text-sm text-gray-400 font-['Chivo'] leading-relaxed">{feat.desc}</p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* SOS Highlight */}
      <section className="py-24 bg-[#060a14]" data-testid="sos-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <RevealSection className="lg:col-span-6">
              <div className="relative flex items-center justify-center py-16">
                {/* SOS Button Visual */}
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-red-500/10 animate-ping" style={{ animationDuration: "2s" }} />
                  <div className="absolute inset-[-20px] rounded-full border-2 border-red-500/20 animate-pulse" />
                  <div
                    data-testid="sos-button-visual"
                    className="relative w-40 h-40 rounded-full bg-gradient-to-br from-red-600 to-red-800 flex flex-col items-center justify-center shadow-[0_0_60px_rgba(239,68,68,0.4)] border-4 border-red-500/40 cursor-default"
                  >
                    <AlertCircle size={36} className="text-white mb-2" />
                    <span className="font-['Unbounded'] font-black text-white text-xl tracking-wider">SOS</span>
                    <span className="text-red-200 text-xs font-['Chivo'] mt-1">Emergency Alert</span>
                  </div>
                </div>
              </div>
            </RevealSection>
            <RevealSection className="lg:col-span-6" delay={0.2}>
              <span className="inline-block text-xs tracking-[0.25em] uppercase font-bold text-red-400 mb-3 font-['Chivo']">Emergency SOS</span>
              <h2 className="font-['Unbounded'] font-bold text-2xl sm:text-3xl text-white mb-4">
                Help Is Always One Tap Away
              </h2>
              <p className="text-gray-400 font-['Chivo'] leading-relaxed mb-6">
                NEXRYDE's built-in SOS button is accessible on every active trip screen. One tap instantly alerts our safety team and your emergency contacts with your real-time location.
              </p>
              <ul className="space-y-3">
                {[
                  "Instant alert to safety team",
                  "Real-time location shared with emergency contacts",
                  "Available throughout every active trip",
                  "Works even with poor internet connectivity",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-gray-300 font-['Chivo']">
                    <CheckCircle size={16} className="text-red-400 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Our Commitment */}
      <section className="py-24" data-testid="safety-commitment">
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
            <div className="text-center mt-10">
              <Link
                to="/contact"
                data-testid="safety-contact-btn"
                className="inline-flex items-center gap-2 bg-[#3b82f6] hover:bg-[#2563eb] text-white font-black font-['Unbounded'] text-xs py-3 px-7 rounded-full transition-all duration-300 hover:shadow-[0_0_25px_rgba(59,130,246,0.4)]"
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
