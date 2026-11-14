import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Download, UserCheck, MapPin, Car, Navigation, Star,
  CreditCard, Phone, Shield, CheckCircle, ArrowRight
} from "lucide-react";
import { RevealSection, SectionLabel, ParticleBackground } from "../components/UIHelpers";

const riderSteps = [
  {
    step: "01",
    icon: Download,
    title: "Download & Sign Up",
    desc: "Download the NEXRYDE app from Google Play Store. Create your account in seconds using your email address.",
  },
  {
    step: "02",
    icon: MapPin,
    title: "Set Your Location",
    desc: "Enter your pickup point and destination. NEXRYDE uses GPS to locate you precisely, anywhere in Nigeria — nationwide coverage across all 36 states.",
  },
  {
    step: "03",
    icon: Car,
    title: "Choose Your Ride",
    desc: "Select from Economy, Comfort, XL, or Premium vehicle types. Set your preferred fare and receive driver offers instantly.",
  },
  {
    step: "04",
    icon: Navigation,
    title: "Track Your Ride",
    desc: "Watch your driver approach in real time. Chat or call your driver directly through the app — no personal numbers shared.",
  },
  {
    step: "05",
    icon: CreditCard,
    title: "Pay Your Way",
    desc: "Pay with cash, bank transfer, or digital wallet. Your choice, every time. Safe, secure, and transparent.",
  },
  {
    step: "06",
    icon: Star,
    title: "Rate & Review",
    desc: "After every trip, rate your driver. Your feedback helps maintain NEXRYDE's high service standards for everyone.",
  },
];

const driverSteps = [
  {
    step: "01",
    icon: Download,
    title: "Download & Register",
    desc: "Download NEXRYDE Driver app. Sign up with your email. The process is fast and straightforward.",
  },
  {
    step: "02",
    icon: UserCheck,
    title: "Verify Your Profile",
    desc: "Submit your driver's license, vehicle documents, and complete a simple background check. Verification usually takes 24-48 hours.",
  },
  {
    step: "03",
    icon: CheckCircle,
    title: "Get 30 Free Trips",
    desc: "After verification, complete your first 30 trips with no subscription fee — keep every naira. After that, pay a flat ₦18,000 a month (or ₦5,000 a week), still 0% commission. No upfront payment required, ever.",
  },
  {
    step: "04",
    icon: Navigation,
    title: "Find Trips with Heatmap",
    desc: "Use the live demand heatmap to position yourself where riders need you most. Smarter positioning means more trips, more earnings.",
  },
  {
    step: "05",
    icon: Car,
    title: "Accept Rides & Drive",
    desc: "Accept ride requests from nearby riders. Navigate to pickup, complete the trip. Simple, smooth, professional.",
  },
  {
    step: "06",
    icon: Star,
    title: "Earn & Keep 100%",
    desc: "Receive your full fare for every trip. No per-trip deduction — ever. Track your daily, weekly, and monthly earnings on your dashboard.",
  },
];

export default function HowItWorksPage() {
  const [activeTab, setActiveTab] = useState("riders");

  const steps = activeTab === "riders" ? riderSteps : driverSteps;

  return (
    <div className="bg-[#0a0e1a] pt-20" data-testid="how-it-works-page">
      {/* Hero */}
      <section className="relative pt-20 sm:pt-32 pb-10 sm:pb-16 neon-grid overflow-hidden">
        <ParticleBackground />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-[#4ade80]/5 blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-center">
          <RevealSection>
            <SectionLabel text="How It Works" />
            <h1 className="font-['Unbounded'] font-black text-4xl sm:text-5xl lg:text-6xl text-white mb-5">
              Simple.{" "}
              <span className="text-[#4ade80]" style={{ textShadow: "0 0 30px rgba(74,222,128,0.6)" }}>
                Fast.
              </span>
              {" "}Smart.
            </h1>
            <p className="text-gray-300 font-['Chivo'] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Whether you're booking a ride or driving to earn, NEXRYDE makes every step effortless.
            </p>
          </RevealSection>
        </div>
      </section>

      {/* Tabs */}
      <section className="py-14 sm:py-24" data-testid="how-it-works-tabs">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 lg:px-12">
          {/* Tab Switcher */}
          <RevealSection>
            <div className="flex justify-center mb-16">
              <div className="bg-[#0d1426] border border-white/10 rounded-full p-1.5 flex gap-2" data-testid="tab-switcher">
                <button
                  data-testid="tab-riders"
                  onClick={() => setActiveTab("riders")}
                  className={`font-['Unbounded'] font-bold text-sm py-3 px-8 rounded-full transition-all duration-300 ${
                    activeTab === "riders"
                      ? "bg-[#4ade80] text-[#0a0e1a] shadow-[0_0_20px_rgba(74,222,128,0.4)]"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  For Riders
                </button>
                <button
                  data-testid="tab-drivers"
                  onClick={() => setActiveTab("drivers")}
                  className={`font-['Unbounded'] font-bold text-sm py-3 px-8 rounded-full transition-all duration-300 ${
                    activeTab === "drivers"
                      ? "bg-[#4ade80] text-[#0a0e1a] shadow-[0_0_20px_rgba(74,222,128,0.4)]"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  For Drivers
                </button>
              </div>
            </div>
          </RevealSection>

          {/* Steps */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              data-testid={`steps-${activeTab}`}
            >
              <div className="space-y-6">
                {steps.map((step, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    data-testid={`step-${i}`}
                    className="flex gap-6 group"
                  >
                    {/* Step indicator with line */}
                    <div className="flex flex-col items-center">
                      <div className="w-12 h-12 rounded-full bg-[#0d1426] border-2 border-[#4ade80]/40 group-hover:border-[#4ade80] transition-colors flex items-center justify-center flex-shrink-0">
                        <step.icon size={18} className="text-[#4ade80]" />
                      </div>
                      {i < steps.length - 1 && (
                        <div className="w-0.5 flex-1 bg-gradient-to-b from-[#4ade80]/30 to-transparent mt-2 min-h-[40px]" />
                      )}
                    </div>
                    {/* Content */}
                    <div className="bg-[#0d1426] border border-white/5 hover:border-[#4ade80]/30 rounded-2xl p-6 flex-1 mb-2 transition-all duration-300">
                      <div className="flex items-start justify-between mb-2">
                        <span className="text-[10px] tracking-widest text-[#4ade80] font-bold font-['Chivo']">STEP {step.step}</span>
                      </div>
                      <h3 className="font-['Unbounded'] font-bold text-white text-base mb-2">{step.title}</h3>
                      <p className="text-gray-400 text-sm font-['Chivo'] leading-relaxed">{step.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 sm:py-24 bg-[#060a14]" data-testid="how-it-works-cta">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <RevealSection>
            <h2 className="font-['Unbounded'] font-bold text-2xl sm:text-3xl text-white mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-gray-400 font-['Chivo'] mb-8">
              {activeTab === "riders"
                ? "Book your first ride in minutes. NEXRYDE is coming to the Play Store very soon."
                : "Start driving and keep 100% of your earnings. Join NEXRYDE today."}
            </p>
            <Link
              to="/download"
              data-testid="how-it-works-download-btn"
              className="inline-flex items-center gap-2 bg-[#4ade80] hover:bg-[#22c55e] text-[#0a0e1a] font-black font-['Unbounded'] text-sm py-4 px-10 rounded-full transition-all duration-300 hover:shadow-[0_0_30px_rgba(74,222,128,0.5)]"
            >
              Download the App <ArrowRight size={16} />
            </Link>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
