import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { CheckCircle, Target, Heart, ArrowRight } from "lucide-react";
import { RevealSection, SectionLabel, ParticleBackground } from "../components/UIHelpers";

const ABOUT_IMG = "https://customer-assets.emergentagent.com/job_nexryde-preview/artifacts/7l80k71g_nex2.jpg";
const DRIVER_IMG = "https://images.unsplash.com/photo-1721197909676-6c14edf77e6f?crop=entropy&cs=srgb&fm=jpg&w=800&q=80";

const values = [
  { icon: Heart, title: "Driver First", desc: "We built NEXRYDE with one goal: to give Nigerian drivers the earnings they deserve. Zero per-trip cuts, ever." },
  { icon: Target, title: "Fair for Riders", desc: "Competitive, transparent fares. Riders set offers, drivers choose. A marketplace built on fairness." },
  { icon: CheckCircle, title: "Safety Obsessed", desc: "Every driver is verified. Every trip is tracked. SOS tools are always within reach." },
];

const team = [
  { name: "ADMOBLORDGROUP", role: "Technology & Operations", desc: "Building Nigeria's most driver-friendly transport technology platform." },
];

export default function AboutPage() {
  return (
    <div className="bg-[#0a0e1a] pt-20" data-testid="about-page">
      {/* Hero */}
      <section className="relative pt-32 pb-20 neon-grid overflow-hidden">
        <ParticleBackground />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#4ade80]/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-[#3b82f6]/5 blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left */}
            <RevealSection className="lg:col-span-6">
              <SectionLabel text="About NEXRYDE" />
              <h1 className="font-['Unbounded'] font-black text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-6">
                Built for{" "}
                <span className="text-[#4ade80]" style={{ textShadow: "0 0 30px rgba(74,222,128,0.6)" }}>
                  Nigeria.
                </span>
                <br />Built for You.
              </h1>
              <p className="text-gray-300 text-base sm:text-lg font-['Chivo'] leading-relaxed max-w-xl">
                Nigeria's driver-first ride-hailing platform — empowering drivers with full earnings while delivering safe, affordable rides to passengers across every city in the country.
              </p>
            </RevealSection>

            {/* Right — floating stat badges */}
            <RevealSection className="lg:col-span-6" delay={0.2}>
              <div className="relative flex items-center justify-center h-64 lg:h-80">
                {/* Center glow */}
                <div className="absolute w-48 h-48 rounded-full bg-[#4ade80]/8 blur-[60px]" />
                {/* Stat badges */}
                <div className="relative grid grid-cols-2 gap-4 w-full max-w-sm">
                  {[
                    { value: "100%", label: "Driver Earnings", color: "#4ade80" },
                    { value: "0%", label: "Commission", color: "#4ade80" },
                    { value: "All", label: "Nigerian Cities", color: "#3b82f6" },
                    { value: "48hr", label: "Free Trial", color: "#3b82f6" },
                  ].map((s, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 + i * 0.12, duration: 0.5 }}
                      className="bg-[#0d1426] border rounded-2xl p-5 text-center"
                      style={{ borderColor: `${s.color}25` }}
                    >
                      <div className="font-['Unbounded'] font-black text-3xl mb-1" style={{ color: s.color, textShadow: `0 0 20px ${s.color}50` }}>
                        {s.value}
                      </div>
                      <div className="text-gray-400 text-xs font-['Chivo']">{s.label}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24" data-testid="about-story">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <RevealSection className="lg:col-span-5">
              <div className="relative">
                <div className="absolute inset-0 rounded-2xl bg-[#4ade80]/10 blur-2xl" />
                <img
                  src={ABOUT_IMG}
                  alt="NEXRYDE App"
                  data-testid="about-app-image"
                  className="relative rounded-2xl w-full object-cover shadow-[0_0_40px_rgba(74,222,128,0.15)] border border-[#4ade80]/10"
                />
              </div>
            </RevealSection>
            <RevealSection className="lg:col-span-7" delay={0.2}>
              <SectionLabel text="Our Story" />
              <h2 className="font-['Unbounded'] font-bold text-2xl sm:text-3xl lg:text-4xl text-white mb-6">
                Why We Built NEXRYDE
              </h2>
              <div className="space-y-4 text-gray-300 font-['Chivo'] leading-relaxed">
                <p>
                  Nigerian drivers are the backbone of urban mobility — yet traditional ride-hailing platforms take significant cuts from every single trip. Drivers work long hours only to see a large portion of their earnings deducted as commission.
                </p>
                <p>
                  NEXRYDE was built to change that. We believe drivers deserve to keep what they earn. Our flat subscription model means drivers pay a simple monthly fee and keep{" "}
                  <strong className="text-[#4ade80]">100% of every fare</strong>.
                </p>
                <p>
                  Powered by advanced AI technology, NEXRYDE is available in <strong className="text-white">every city across Nigeria</strong> — all 36 states and the FCT. Riders get safe, affordable, and reliable transportation with live tracking, verified drivers, multiple payment options, and AI-powered voice booking coming soon.
                </p>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-[#060a14]" data-testid="about-values">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <RevealSection>
            <div className="text-center mb-16">
              <SectionLabel text="Our Values" />
              <h2 className="font-['Unbounded'] font-bold text-2xl sm:text-3xl text-white">
                What Drives Us
              </h2>
            </div>
          </RevealSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((val, i) => (
              <RevealSection key={i} delay={i * 0.15}>
                <div
                  data-testid={`value-card-${i}`}
                  className="bg-[#0d1426] border border-white/5 hover:border-[#4ade80]/40 rounded-2xl p-8 transition-all duration-300 text-center"
                >
                  <div className="w-14 h-14 rounded-full bg-[#4ade80]/10 flex items-center justify-center mx-auto mb-5 border border-[#4ade80]/20">
                    <val.icon size={24} className="text-[#4ade80]" />
                  </div>
                  <h3 className="font-['Unbounded'] font-bold text-lg text-white mb-3">{val.title}</h3>
                  <p className="text-sm text-gray-400 font-['Chivo'] leading-relaxed">{val.desc}</p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24" data-testid="about-mission">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <RevealSection>
              <div className="bg-[#0d1426] border border-[#4ade80]/20 rounded-2xl p-8 h-full" data-testid="mission-card">
                <SectionLabel text="Our Mission" />
                <h3 className="font-['Unbounded'] font-bold text-xl sm:text-2xl text-white mb-4">
                  Empowering Every Nigerian
                </h3>
                <p className="text-gray-400 font-['Chivo'] leading-relaxed">
                  To build Nigeria's most fair, AI-advanced, and driver-first ride-hailing platform — available in every city across the nation, where drivers keep 100% of their earnings and riders enjoy safe, reliable, affordable transportation everywhere.
                </p>
              </div>
            </RevealSection>
            <RevealSection delay={0.15}>
              <div className="bg-[#0d1426] border border-[#3b82f6]/20 rounded-2xl p-8 h-full" data-testid="vision-card">
                <span className="inline-block text-xs tracking-[0.25em] uppercase font-bold text-[#3b82f6] mb-3 font-['Chivo']">Our Vision</span>
                <h3 className="font-['Unbounded'] font-bold text-xl sm:text-2xl text-white mb-4">
                  Nigeria's #1 AI-Advanced Ride Platform
                </h3>
                <p className="text-gray-400 font-['Chivo'] leading-relaxed">
                  To be Nigeria's number one AI-advanced ride-hailing platform — fast, reliable, and available in every city across all 36 states. Voice booking, smart matching, and cutting-edge technology built for every Nigerian.
                </p>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Developer */}
      <section className="py-24 bg-[#060a14]" data-testid="about-developer">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-center">
          <RevealSection>
            <SectionLabel text="Developed By" />
            <h2 className="font-['Unbounded'] font-bold text-2xl sm:text-3xl text-white mb-4">ADMOBLORDGROUP</h2>
            <p className="text-gray-400 font-['Chivo'] max-w-xl mx-auto mb-8 leading-relaxed">
              A Nigerian technology company dedicated to building impactful digital products for the African market.
              NEXRYDE is our flagship mobility platform.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="mailto:admoblordgroup@gmail.com" data-testid="about-email-link" className="text-sm text-gray-400 hover:text-[#4ade80] transition-colors font-['Chivo']">
                admoblordgroup@gmail.com
              </a>
              <span className="hidden sm:block text-gray-600">|</span>
              <a href="https://www.admoblordgroup.com" target="_blank" rel="noopener noreferrer" data-testid="about-website-link" className="text-sm text-gray-400 hover:text-[#4ade80] transition-colors font-['Chivo']">
                www.admoblordgroup.com
              </a>
            </div>
            <div className="mt-8">
              <Link
                to="/contact"
                data-testid="about-contact-cta"
                className="inline-flex items-center gap-2 bg-[#4ade80] hover:bg-[#22c55e] text-[#0a0e1a] font-black font-['Unbounded'] text-xs py-3 px-7 rounded-full transition-all duration-300 hover:shadow-[0_0_25px_rgba(74,222,128,0.4)]"
              >
                Get in Touch <ArrowRight size={14} />
              </Link>
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
