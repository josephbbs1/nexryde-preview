import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import { useMemo } from "react";
import { CheckCircle, Smartphone, ArrowRight, Apple, QrCode, Sparkles } from "lucide-react";
import { RevealSection, SectionLabel, ParticleBackground } from "../components/UIHelpers";
import { PLAY_STORE_URL, PLAY_STORE_QR, APP_STORE_URL } from "../config/appLinks";

const APP_SCREENSHOTS = [
  "https://customer-assets.emergentagent.com/job_nexryde-preview/artifacts/7l80k71g_nex2.jpg",
  "https://customer-assets.emergentagent.com/job_nexryde-preview/artifacts/5h5hf1or_nex3.jpg",
  "https://customer-assets.emergentagent.com/job_nexryde-preview/artifacts/3w8up2k7_nex4.jpg",
  "https://customer-assets.emergentagent.com/job_nexryde-preview/artifacts/kixbzavj_nex5.jpg",
];

export default function DownloadPage() {
  const { search } = useLocation();
  const isIos = useMemo(() => new URLSearchParams(search).get("ios") === "1", [search]);

  return (
    <div className="bg-[#0a0e1a] pt-20" data-testid="download-page">
      {isIos && (
        <div
          data-testid="ios-banner"
          className="bg-[#3b82f6]/15 border-y border-[#3b82f6]/40"
        >
          <div className="max-w-5xl mx-auto px-4 sm:px-8 lg:px-12 py-3.5 flex items-center justify-center gap-3 text-center">
            <Apple size={18} className="text-[#3b82f6] flex-shrink-0" />
            <p className="text-sm text-gray-100 font-['Chivo']">
              <strong className="text-[#3b82f6]">You're on iPhone.</strong>{" "}
              NEXRYDE is live on the App Store — tap the App Store button below to install.
            </p>
          </div>
        </div>
      )}

      {/* Hero */}
      <section className="relative sm:min-h-screen flex items-center justify-center neon-grid overflow-hidden py-16 sm:py-24">
        <ParticleBackground />
        {/* Radar pulse */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[600px] h-[600px] rounded-full border border-[#4ade80]/5 animate-ping" style={{ animationDuration: "3s" }} />
          <div className="absolute w-[400px] h-[400px] rounded-full border border-[#4ade80]/10 animate-ping" style={{ animationDuration: "2.5s", animationDelay: "0.5s" }} />
          <div className="absolute w-96 h-96 rounded-full bg-[#4ade80]/5 blur-[100px]" />
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <span className="inline-flex items-center gap-2 text-xs tracking-[0.25em] uppercase font-bold text-[#4ade80] mb-4 font-['Chivo'] border border-[#4ade80]/30 rounded-full px-4 py-1">
                  <Sparkles size={12} /> Now Live on Google Play &amp; App Store
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-['Unbounded'] font-black text-4xl sm:text-5xl text-white leading-tight mb-6"
              >
                Download{" "}
                <span className="text-[#4ade80]" style={{ textShadow: "0 0 30px rgba(74,222,128,0.6)" }}>
                  NEXRYDE
                </span>
                <br />Today
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-gray-300 font-['Chivo'] text-lg leading-relaxed mb-8"
              >
                NEXRYDE is officially live on the Google Play Store and the App Store. Install the app in seconds
                and start riding or driving with <strong className="text-white">100% earnings</strong>{" "}
                — available nationwide across Nigeria.
              </motion.p>

              {/* Store Badges */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-3"
              >
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="playstore-download-btn"
                  className="group flex items-center gap-3 bg-[#4ade80] hover:bg-[#22c55e] text-[#0a0e1a] rounded-2xl px-5 py-4 transition-all duration-300 hover:shadow-[0_0_30px_rgba(74,222,128,0.5)] active:scale-95"
                >
                  <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
                    <path d="M4.24 31.7c.4.22.87.22 1.28 0l17.54-10-5.34-5.34L4.24 31.7z" fill="currentColor"/>
                    <path d="M27.78 13.59a2 2 0 000-3.17l-4.46-2.51-6 6 6 6 4.46-2.52c.43-.24.66-.7.66-1.12-.01-.42-.23-.58-.66-.8z" fill="currentColor" fillOpacity="0.8"/>
                    <path d="M3.3.32a2 2 0 00-.64 1.52v28.32c0 .59.22 1.12.64 1.52L16 16 3.3.32z" fill="currentColor" fillOpacity="0.7"/>
                    <path d="M4.24.32L16 12.08l5.34-5.34L5.52.1a1.34 1.34 0 00-1.28.22z" fill="currentColor" fillOpacity="0.9"/>
                  </svg>
                  <div className="text-left">
                    <p className="text-[10px] font-['Chivo'] uppercase tracking-widest opacity-80">Get it on</p>
                    <p className="font-black font-['Unbounded'] text-base leading-tight">Google Play</p>
                  </div>
                </a>

                <a
                  href={APP_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="appstore-download-btn"
                  className="group flex items-center gap-3 bg-[#0d1426] border border-white/10 hover:border-[#4ade80]/40 rounded-2xl px-5 py-4 transition-all duration-300 hover:shadow-[0_0_25px_rgba(74,222,128,0.25)] active:scale-95"
                >
                  <Apple size={30} className="text-gray-200" />
                  <div className="text-left">
                    <p className="text-[10px] font-['Chivo'] uppercase tracking-widest text-gray-400">Download on the</p>
                    <p className="font-black font-['Unbounded'] text-base leading-tight text-white">App Store</p>
                  </div>
                </a>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-xs text-gray-500 font-['Chivo'] mt-6 flex items-center gap-2"
              >
                <CheckCircle size={12} className="text-[#4ade80]" />
                Free download — Android 7.0+ and iOS 15+
              </motion.p>
            </div>

            {/* Right column — QR code + screenshot */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-col items-center gap-6"
            >
              {/* QR code card */}
              <div
                data-testid="playstore-qr-card"
                className="relative bg-[#0d1426] border border-[#4ade80]/30 rounded-3xl p-6 sm:p-7 shadow-[0_0_40px_rgba(74,222,128,0.15)] w-full max-w-xs"
              >
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#4ade80] text-[#0a0e1a] text-[10px] font-black font-['Unbounded'] uppercase tracking-widest px-3 py-1 rounded-full flex items-center gap-1.5">
                  <QrCode size={12} /> Scan to Install
                </div>
                <div className="bg-[#0d1426] rounded-2xl p-3 flex items-center justify-center border border-white/5">
                  <img
                    src={PLAY_STORE_QR}
                    alt="Scan QR to download NEXRYDE on Google Play"
                    data-testid="playstore-qr-image"
                    width="220"
                    height="220"
                    className="w-full max-w-[220px] aspect-square rounded-lg"
                  />
                </div>
                <p className="text-center text-xs text-gray-400 font-['Chivo'] mt-4 leading-relaxed">
                  Point your camera at the code — opens the Play Store instantly.
                </p>
              </div>

              {/* Mini screenshot preview */}
              <div className="hidden sm:grid grid-cols-3 gap-2 w-full max-w-xs">
                {APP_SCREENSHOTS.slice(0, 3).map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt={`NEXRYDE Screenshot ${i + 1}`}
                    data-testid={`download-screenshot-${i}`}
                    className="rounded-xl w-full shadow-[0_0_12px_rgba(74,222,128,0.1)] border border-white/5"
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick 3-step */}
      <section className="py-12 sm:py-20 bg-[#060a14] border-y border-white/5" data-testid="download-steps">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 lg:px-12">
          <RevealSection>
            <div className="text-center mb-12">
              <SectionLabel text="Up & Running in 60 Seconds" />
              <h2 className="font-['Unbounded'] font-bold text-2xl sm:text-3xl text-white">
                Three Steps. That's It.
              </h2>
            </div>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { n: "01", title: "Install the App", desc: "Tap the Play Store button or scan the QR code — NEXRYDE is free to download." },
              { n: "02", title: "Sign Up", desc: "Create your rider or driver account in under a minute. Verification is fast." },
              { n: "03", title: "Ride or Drive", desc: "Book your first ride instantly, or start earning — keep 100% of every trip." },
            ].map((step, i) => (
              <RevealSection key={i} delay={i * 0.12}>
                <div
                  data-testid={`download-step-${i}`}
                  className="relative bg-[#0d1426] border border-white/5 hover:border-[#4ade80]/40 rounded-2xl p-7 transition-all duration-300 h-full"
                >
                  <div className="absolute -top-3 -right-3 w-10 h-10 rounded-xl bg-[#4ade80] text-[#0a0e1a] font-['Unbounded'] font-black text-sm flex items-center justify-center">
                    {step.n}
                  </div>
                  <Smartphone size={22} className="text-[#4ade80] mb-4" />
                  <h3 className="font-['Unbounded'] font-bold text-base text-white mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-400 font-['Chivo'] leading-relaxed">{step.desc}</p>
                </div>
              </RevealSection>
            ))}
          </div>

          <RevealSection delay={0.4}>
            <div className="text-center mt-12">
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="steps-cta-btn"
                className="inline-flex items-center gap-2 bg-[#4ade80] hover:bg-[#22c55e] text-[#0a0e1a] font-black font-['Unbounded'] text-xs py-3.5 px-8 rounded-full transition-all duration-300 hover:shadow-[0_0_25px_rgba(74,222,128,0.5)]"
              >
                Install NEXRYDE Now <ArrowRight size={14} />
              </a>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* App Features Summary */}
      <section className="py-14 sm:py-24 bg-[#0a0e1a]" data-testid="download-features">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 lg:px-12">
          <RevealSection>
            <div className="text-center mb-12">
              <SectionLabel text="What's Inside" />
              <h2 className="font-['Unbounded'] font-bold text-2xl sm:text-3xl text-white">
                Everything in the NEXRYDE App
              </h2>
            </div>
          </RevealSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "For Riders",
                color: "#3b82f6",
                items: [
                  "Economy, Comfort, XL & Premium rides",
                  "Set your fare & receive driver offers",
                  "Live GPS trip tracking",
                  "Cash & bank transfer payments",
                  "In-app call & chat with driver",
                  "SOS emergency button",
                  "Book rides for others",
                  "Voice Booking — Coming Soon (AI-powered)",
                ],
              },
              {
                title: "For Drivers",
                color: "#4ade80",
                items: [
                  "Keep 100% of all trip earnings",
                  "30 free trips for new drivers, then ₦18,000/month (0% commission)",
                  "Anti-Surge Protection & Salary Mode",
                  "Earnings Vault — secure savings with interest",
                  "Live demand heatmap",
                  "Daily, weekly & monthly earnings dashboard",
                  "NEXRYDE Score & performance leaderboards",
                  "Black Shield legal protection for drivers",
                ],
              },
            ].map((section, i) => (
              <RevealSection key={i} delay={i * 0.15}>
                <div
                  data-testid={`download-feature-section-${i}`}
                  className="bg-[#0d1426] border rounded-2xl p-8"
                  style={{ borderColor: `${section.color}20` }}
                >
                  <h3
                    className="font-['Unbounded'] font-bold text-xl mb-6"
                    style={{ color: section.color, textShadow: `0 0 20px ${section.color}50` }}
                  >
                    {section.title}
                  </h3>
                  <ul className="space-y-3">
                    {section.items.map((item, j) => (
                      <li key={j} className="flex items-center gap-3 text-sm text-gray-300 font-['Chivo']">
                        <CheckCircle size={14} style={{ color: section.color, flexShrink: 0 }} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
