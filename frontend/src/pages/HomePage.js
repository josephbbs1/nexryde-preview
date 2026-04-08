import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  MapPin, Shield, Zap, Star, Users, TrendingUp, Clock,
  CheckCircle, ArrowRight, Phone, MessageCircle, CreditCard,
  Navigation, Award, Activity
} from "lucide-react";
import { ParticleBackground, RevealSection, SectionLabel } from "../components/UIHelpers";

const LOGO_URL = "https://customer-assets.emergentagent.com/job_nexryde-preview/artifacts/jmnsa9le_%20NEXRYDE.png";
const APP_SCREENSHOTS = [
  "https://customer-assets.emergentagent.com/job_nexryde-preview/artifacts/i2or5ogc_nex.jpg",
  "https://customer-assets.emergentagent.com/job_nexryde-preview/artifacts/7l80k71g_nex2.jpg",
  "https://customer-assets.emergentagent.com/job_nexryde-preview/artifacts/5h5hf1or_nex3.jpg",
  "https://customer-assets.emergentagent.com/job_nexryde-preview/artifacts/3w8up2k7_nex4.jpg",
  "https://customer-assets.emergentagent.com/job_nexryde-preview/artifacts/kixbzavj_nex5.jpg",
];
const CITY_IMG = "https://images.unsplash.com/photo-1707011017057-e80acf66ddeb?crop=entropy&cs=srgb&fm=jpg&w=800&q=80";
const DRIVER_IMG = "https://images.unsplash.com/photo-1721197909676-6c14edf77e6f?crop=entropy&cs=srgb&fm=jpg&w=800&q=80";

const riderFeatures = [
  { icon: Zap, title: "Book in Seconds", desc: "Request a ride instantly. Economy, Comfort, XL, or Premium — all available." },
  { icon: Navigation, title: "Live Trip Tracking", desc: "Track your driver in real-time from pickup to destination." },
  { icon: CreditCard, title: "Flexible Payments", desc: "Pay by cash, bank transfer, or digital wallet — your choice." },
  { icon: MessageCircle, title: "In-App Chat & Call", desc: "Communicate directly with your driver without sharing personal numbers." },
  { icon: Users, title: "Book for Others", desc: "Book rides for family and loved ones with ease." },
  { icon: Star, title: "Set Your Fare", desc: "Set your preferred fare and receive offers from nearby drivers." },
];

const driverFeatures = [
  { icon: TrendingUp, title: "100% Earnings", desc: "Keep every naira you earn. Zero per-trip commission deducted." },
  { icon: Clock, title: "48-Hour Free Trial", desc: "Start driving immediately — free for 48 hours after verification." },
  { icon: Activity, title: "Demand Heatmap", desc: "See where rides are busy in real-time to maximize your earnings." },
  { icon: Award, title: "Challenges & Badges", desc: "Earn rewards for performance milestones and consistency." },
  { icon: CheckCircle, title: "Flexible Schedule", desc: "Drive whenever you want. You're in full control of your time." },
  { icon: Users, title: "Driver Community", desc: "Join a growing community of professional drivers across Nigeria." },
];

const stats = [
  { value: "0%", label: "Commission", sub: "Per trip" },
  { value: "100%", label: "Driver Earnings", sub: "Kept by you" },
  { value: "48hr", label: "Free Trial", sub: "For new drivers" },
  { value: "3", label: "Cities", sub: "& expanding" },
];

export default function HomePage() {
  return (
    <div className="bg-[#0a0e1a]" data-testid="home-page">
      {/* HERO */}
      <section
        data-testid="hero-section"
        className="relative min-h-screen flex items-center justify-center neon-grid overflow-hidden pt-20"
      >
        <ParticleBackground />
        {/* Background glow blobs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[#4ade80]/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-[#3b82f6]/5 blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[85vh]">
            {/* Left Content */}
            <div className="lg:col-span-6 flex flex-col justify-center pt-16 lg:pt-0">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <span className="inline-block text-xs tracking-[0.25em] uppercase font-bold text-[#4ade80] mb-4 font-['Chivo'] border border-[#4ade80]/30 rounded-full px-4 py-1">
                  Nigeria's Driver-First App
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-['Unbounded'] font-black text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.1] mb-6"
              >
                Ride Smart.{" "}
                <span className="text-[#4ade80]" style={{ textShadow: "0 0 30px rgba(74,222,128,0.6)" }}>
                  Ride Safe.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-base sm:text-lg text-gray-300 mb-8 leading-relaxed font-['Chivo'] max-w-lg"
              >
                Book affordable rides in seconds or drive and keep{" "}
                <strong className="text-[#4ade80]">100% of your earnings</strong>.
                Nigeria's fairest ride-hailing platform — zero per-trip commission.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link
                  to="/download"
                  data-testid="hero-download-btn"
                  className="flex items-center justify-center gap-3 bg-[#4ade80] hover:bg-[#22c55e] text-[#0a0e1a] font-black font-['Unbounded'] text-sm py-4 px-8 rounded-full transition-all duration-300 hover:shadow-[0_0_30px_rgba(74,222,128,0.5)] active:scale-95"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M3.18 23.76c.3.17.65.17.96 0L16.5 16.5 12.5 12.5 3.18 23.76z"/><path d="M20.84 10.19a1.5 1.5 0 000-2.38L17.5 5.92l-4.5 4.5 4.5 4.5 3.34-1.89c.32-.18.5-.52.5-.84z"/><path d="M2.48.24a1.5 1.5 0 00-.48 1.14v21.24c0 .44.17.84.48 1.14L12.5 13.5 2.48.24z"/><path d="M3.18.24L12.5 9.5l4-4L4.14.07a1 1 0 00-.96.17z"/></svg>
                  Coming Soon on Play Store
                </Link>
                <Link
                  to="/how-it-works"
                  data-testid="hero-learn-more-btn"
                  className="flex items-center justify-center gap-2 bg-transparent border-2 border-[#3b82f6] text-[#3b82f6] hover:bg-[#3b82f6]/10 font-bold font-['Unbounded'] text-sm py-4 px-8 rounded-full transition-all duration-300 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]"
                >
                  How It Works <ArrowRight size={16} />
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-8 flex items-center gap-6 text-sm text-gray-400 font-['Chivo']"
              >
                <div className="flex items-center gap-1.5">
                  <MapPin size={14} className="text-[#4ade80]" />
                  <span>Lagos</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin size={14} className="text-[#4ade80]" />
                  <span>Abuja</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin size={14} className="text-[#4ade80]" />
                  <span>Port Harcourt</span>
                </div>
              </motion.div>
            </div>

            {/* Right — App Screenshot */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="relative float-anim"
              >
                <div className="absolute inset-0 rounded-3xl bg-[#4ade80]/10 blur-3xl" />
                <img
                  src={APP_SCREENSHOTS[1]}
                  alt="NEXRYDE App"
                  data-testid="hero-app-screenshot"
                  className="relative rounded-3xl w-full max-w-sm lg:max-w-md shadow-[0_0_60px_rgba(74,222,128,0.2)]"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section data-testid="stats-section" className="bg-[#0d1426] border-y border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <RevealSection key={i} delay={i * 0.1}>
                <div data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, "-")}`} className="text-center">
                  <div className="font-['Unbounded'] font-black text-3xl sm:text-4xl text-[#4ade80] mb-1" style={{ textShadow: "0 0 20px rgba(74,222,128,0.4)" }}>
                    {stat.value}
                  </div>
                  <div className="text-white font-bold text-sm font-['Chivo']">{stat.label}</div>
                  <div className="text-gray-500 text-xs font-['Chivo']">{stat.sub}</div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* FOR RIDERS */}
      <section data-testid="riders-section" className="py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <RevealSection>
            <div className="text-center mb-16">
              <SectionLabel text="For Riders" />
              <h2 className="font-['Unbounded'] font-bold text-2xl sm:text-3xl lg:text-4xl text-white mb-4">
                Your Ride, Your Rules
              </h2>
              <p className="text-gray-400 max-w-xl mx-auto font-['Chivo']">
                Book affordable, safe rides in minutes. Set your fare and get matched with verified drivers near you.
              </p>
            </div>
          </RevealSection>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {riderFeatures.map((feat, i) => (
              <RevealSection key={i} delay={i * 0.08} className={i === 0 ? "md:col-span-8" : i === 1 ? "md:col-span-4" : "md:col-span-4"}>
                <div
                  data-testid={`rider-feature-${i}`}
                  className="group bg-[#0d1426] border border-white/5 hover:border-[#4ade80]/40 rounded-2xl p-6 transition-all duration-300 h-full cursor-default"
                  style={{ transition: "border-color 0.3s, box-shadow 0.3s" }}
                  onMouseEnter={e => e.currentTarget.style.boxShadow = "0 0 30px rgba(74,222,128,0.08)"}
                  onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}
                >
                  <div className="w-10 h-10 rounded-xl bg-[#4ade80]/10 flex items-center justify-center mb-4">
                    <feat.icon size={20} className="text-[#4ade80]" />
                  </div>
                  <h3 className="font-['Unbounded'] font-bold text-base text-white mb-2">{feat.title}</h3>
                  <p className="text-sm text-gray-400 font-['Chivo'] leading-relaxed">{feat.desc}</p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* APP SCREENSHOTS MARQUEE */}
      <section data-testid="screenshots-section" className="py-16 bg-[#060a14] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 mb-10">
          <RevealSection>
            <div className="text-center">
              <SectionLabel text="App Preview" />
              <h2 className="font-['Unbounded'] font-bold text-2xl sm:text-3xl text-white">
                See NEXRYDE in Action
              </h2>
            </div>
          </RevealSection>
        </div>
        <div className="relative">
          <div className="marquee-track gap-6 px-6">
            {[...APP_SCREENSHOTS, ...APP_SCREENSHOTS].map((src, i) => (
              <div key={i} className="flex-shrink-0 w-56 sm:w-72 mx-3">
                <img
                  src={src}
                  alt={`NEXRYDE App Screenshot ${i + 1}`}
                  data-testid={`screenshot-${i}`}
                  className="rounded-2xl w-full shadow-[0_0_30px_rgba(74,222,128,0.12)] border border-white/5"
                />
              </div>
            ))}
          </div>
          {/* fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#060a14] to-transparent pointer-events-none z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#060a14] to-transparent pointer-events-none z-10" />
        </div>
      </section>

      {/* FOR DRIVERS */}
      <section data-testid="drivers-section" className="py-24 sm:py-32 bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
            <RevealSection className="lg:col-span-6">
              <SectionLabel text="For Drivers" />
              <h2 className="font-['Unbounded'] font-bold text-2xl sm:text-3xl lg:text-4xl text-white mb-4">
                Drive More.{" "}
                <span className="text-[#4ade80]" style={{ textShadow: "0 0 20px rgba(74,222,128,0.5)" }}>
                  Earn More.
                </span>
              </h2>
              <p className="text-gray-400 font-['Chivo'] leading-relaxed mb-6">
                NEXRYDE is built for Nigerian drivers. Keep every naira from every trip.
                No per-trip commission — just a flat monthly subscription after your free trial.
              </p>
              <Link
                to="/how-it-works"
                data-testid="drivers-cta-btn"
                className="inline-flex items-center gap-2 bg-[#4ade80] hover:bg-[#22c55e] text-[#0a0e1a] font-black font-['Unbounded'] text-xs py-3 px-7 rounded-full transition-all duration-300 hover:shadow-[0_0_25px_rgba(74,222,128,0.4)]"
              >
                Start Driving <ArrowRight size={14} />
              </Link>
            </RevealSection>
            <RevealSection className="lg:col-span-6" delay={0.2}>
              <div className="relative rounded-2xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-[#0a0e1a] via-transparent to-[#4ade80]/10" />
                <img
                  src={DRIVER_IMG}
                  alt="NEXRYDE Driver"
                  data-testid="driver-image"
                  className="w-full h-72 object-cover rounded-2xl"
                />
                <div className="absolute inset-0 border border-[#4ade80]/20 rounded-2xl" />
                {/* overlay badge */}
                <div className="absolute bottom-4 left-4 bg-[#0d1426]/90 backdrop-blur border border-[#4ade80]/30 rounded-xl px-4 py-3">
                  <p className="text-[#4ade80] font-black font-['Unbounded'] text-xl">100%</p>
                  <p className="text-white text-xs font-['Chivo']">Earnings Kept</p>
                </div>
              </div>
            </RevealSection>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {driverFeatures.map((feat, i) => (
              <RevealSection key={i} delay={i * 0.08}>
                <div
                  data-testid={`driver-feature-${i}`}
                  className="bg-[#0d1426] border border-white/5 hover:border-[#4ade80]/40 rounded-2xl p-6 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#4ade80]/10 flex items-center justify-center mb-4">
                    <feat.icon size={20} className="text-[#4ade80]" />
                  </div>
                  <h3 className="font-['Unbounded'] font-bold text-sm text-white mb-2">{feat.title}</h3>
                  <p className="text-sm text-gray-400 font-['Chivo'] leading-relaxed">{feat.desc}</p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* CITY COVERAGE */}
      <section data-testid="cities-section" className="py-24 bg-[#060a14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <RevealSection>
            <div className="text-center mb-12">
              <SectionLabel text="Available Cities" />
              <h2 className="font-['Unbounded'] font-bold text-2xl sm:text-3xl text-white mb-3">
                Now Serving 3 Cities
              </h2>
              <p className="text-gray-400 font-['Chivo']">Expanding to more Nigerian cities soon.</p>
            </div>
          </RevealSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Lagos", desc: "Nigeria's commercial capital. Fast, reliable rides across the city.", active: true },
              { name: "Abuja", desc: "The nation's capital. Premium rides for business and leisure.", active: true },
              { name: "Port Harcourt", desc: "The Garden City. Connect across Rivers State with NEXRYDE.", active: true },
            ].map((city, i) => (
              <RevealSection key={i} delay={i * 0.1}>
                <div
                  data-testid={`city-card-${city.name.toLowerCase().replace(/\s+/g, "-")}`}
                  className="relative group overflow-hidden rounded-2xl border border-white/5 hover:border-[#4ade80]/40 transition-all duration-300"
                >
                  <div
                    className="h-48 bg-cover bg-center"
                    style={{ backgroundImage: `url(${CITY_IMG})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e1a] via-[#0a0e1a]/60 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="flex items-center gap-2 mb-1">
                      <MapPin size={14} className="text-[#4ade80]" />
                      <h3 className="font-['Unbounded'] font-bold text-white text-lg">{city.name}</h3>
                    </div>
                    <p className="text-gray-400 text-sm font-['Chivo']">{city.desc}</p>
                    <span className="inline-block mt-2 text-xs text-[#4ade80] font-bold font-['Chivo'] border border-[#4ade80]/30 rounded-full px-3 py-0.5">
                      Active
                    </span>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* DOWNLOAD CTA */}
      <section data-testid="download-cta-section" className="relative py-32 overflow-hidden neon-grid">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e1a] via-transparent to-[#0a0e1a] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#4ade80]/5 blur-[100px] pointer-events-none" />
        <div className="max-w-3xl mx-auto px-4 sm:px-8 text-center relative z-10">
          <RevealSection>
            <SectionLabel text="Download Now" />
            <h2 className="font-['Unbounded'] font-black text-3xl sm:text-4xl lg:text-5xl text-white mb-4 leading-tight">
              Ready to{" "}
              <span className="text-[#4ade80]" style={{ textShadow: "0 0 30px rgba(74,222,128,0.6)" }}>
                Ride Smart
              </span>
              ?
            </h2>
            <p className="text-gray-300 font-['Chivo'] text-lg mb-8">
              NEXRYDE is coming to the Google Play Store very soon.
              Join the waitlist to be the first to know when we launch.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/download"
                data-testid="bottom-download-btn"
                className="flex items-center justify-center gap-3 bg-[#4ade80] hover:bg-[#22c55e] text-[#0a0e1a] font-black font-['Unbounded'] text-sm py-4 px-10 rounded-full transition-all duration-300 hover:shadow-[0_0_40px_rgba(74,222,128,0.6)] active:scale-95 w-full sm:w-auto"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M3.18 23.76c.3.17.65.17.96 0L16.5 16.5 12.5 12.5 3.18 23.76z"/><path d="M20.84 10.19a1.5 1.5 0 000-2.38L17.5 5.92l-4.5 4.5 4.5 4.5 3.34-1.89c.32-.18.5-.52.5-.84z"/><path d="M2.48.24a1.5 1.5 0 00-.48 1.14v21.24c0 .44.17.84.48 1.14L12.5 13.5 2.48.24z"/><path d="M3.18.24L12.5 9.5l4-4L4.14.07a1 1 0 00-.96.17z"/></svg>
                Join the Waitlist
              </Link>
              <Link
                to="/contact"
                data-testid="bottom-contact-btn"
                className="bg-transparent border-2 border-[#3b82f6] text-[#3b82f6] hover:bg-[#3b82f6]/10 font-bold font-['Unbounded'] text-sm py-4 px-8 rounded-full transition-all duration-300 w-full sm:w-auto"
              >
                Contact Us
              </Link>
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
