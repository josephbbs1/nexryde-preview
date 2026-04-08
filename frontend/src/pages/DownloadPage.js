import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { CheckCircle, Bell, Smartphone, ArrowRight } from "lucide-react";
import { RevealSection, SectionLabel, ParticleBackground } from "../components/UIHelpers";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const APP_SCREENSHOTS = [
  "https://customer-assets.emergentagent.com/job_nexryde-preview/artifacts/i2or5ogc_nex.jpg",
  "https://customer-assets.emergentagent.com/job_nexryde-preview/artifacts/7l80k71g_nex2.jpg",
  "https://customer-assets.emergentagent.com/job_nexryde-preview/artifacts/5h5hf1or_nex3.jpg",
  "https://customer-assets.emergentagent.com/job_nexryde-preview/artifacts/3w8up2k7_nex4.jpg",
  "https://customer-assets.emergentagent.com/job_nexryde-preview/artifacts/kixbzavj_nex5.jpg",
];

export default function DownloadPage() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleWaitlist = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      const res = await axios.post(`${BACKEND_URL}/api/waitlist`, { email, name });
      setSuccess(res.data.message);
      setEmail("");
      setName("");
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#0a0e1a] pt-20" data-testid="download-page">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center neon-grid overflow-hidden py-24">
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
                  <Bell size={12} /> Coming Soon
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-['Unbounded'] font-black text-4xl sm:text-5xl text-white leading-tight mb-6"
              >
                NEXRYDE Is{" "}
                <span className="text-[#4ade80]" style={{ textShadow: "0 0 30px rgba(74,222,128,0.6)" }}>
                  Almost Here
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-gray-300 font-['Chivo'] text-lg leading-relaxed mb-8"
              >
                We're currently under review on the Google Play Store. Join the waitlist to be the
                first to know when we launch and start riding or driving on day one.
              </motion.p>

              {/* Waitlist Form */}
              <motion.form
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                onSubmit={handleWaitlist}
                data-testid="waitlist-form"
                className="space-y-3"
              >
                <input
                  type="text"
                  placeholder="Your Name (optional)"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  data-testid="waitlist-name-input"
                  className="w-full bg-[#0d1426] border border-white/10 text-white rounded-xl px-4 py-3.5 focus:border-[#4ade80] focus:ring-1 focus:ring-[#4ade80] outline-none transition-all font-['Chivo'] text-sm placeholder:text-gray-600"
                />
                <div className="flex gap-3">
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    data-testid="waitlist-email-input"
                    className="flex-1 bg-[#0d1426] border border-white/10 text-white rounded-xl px-4 py-3.5 focus:border-[#4ade80] focus:ring-1 focus:ring-[#4ade80] outline-none transition-all font-['Chivo'] text-sm placeholder:text-gray-600"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    data-testid="waitlist-submit-btn"
                    className="bg-[#4ade80] hover:bg-[#22c55e] text-[#0a0e1a] font-black font-['Unbounded'] text-xs py-3.5 px-6 rounded-xl transition-all duration-300 hover:shadow-[0_0_20px_rgba(74,222,128,0.4)] disabled:opacity-60 whitespace-nowrap"
                  >
                    {loading ? "..." : "Notify Me"}
                  </button>
                </div>

                {success && (
                  <div data-testid="waitlist-success" className="flex items-center gap-2 text-[#4ade80] text-sm font-['Chivo'] bg-[#4ade80]/10 border border-[#4ade80]/20 rounded-lg px-4 py-3">
                    <CheckCircle size={16} /> {success}
                  </div>
                )}
                {error && (
                  <div data-testid="waitlist-error" className="text-red-400 text-sm font-['Chivo'] bg-red-400/10 border border-red-400/20 rounded-lg px-4 py-3">
                    {error}
                  </div>
                )}
              </motion.form>

              {/* Play Store Coming Soon */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-6"
              >
                <a
                  href="https://play.google.com/store"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="playstore-coming-soon-btn"
                  className="inline-flex items-center gap-3 bg-[#0d1426] border border-[#4ade80]/30 hover:border-[#4ade80] rounded-2xl px-5 py-4 transition-all duration-300 hover:shadow-[0_0_20px_rgba(74,222,128,0.2)]"
                >
                  <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
                    <path d="M4.24 31.7c.4.22.87.22 1.28 0l17.54-10-5.34-5.34L4.24 31.7z" fill="#4ade80"/>
                    <path d="M27.78 13.59a2 2 0 000-3.17l-4.46-2.51-6 6 6 6 4.46-2.52c.43-.24.66-.7.66-1.12-.01-.42-.23-.58-.66-.8z" fill="#3b82f6"/>
                    <path d="M3.3.32a2 2 0 00-.64 1.52v28.32c0 .59.22 1.12.64 1.52L16 16 3.3.32z" fill="#22c55e"/>
                    <path d="M4.24.32L16 12.08l5.34-5.34L5.52.1a1.34 1.34 0 00-1.28.22z" fill="#1d4ed8"/>
                  </svg>
                  <div>
                    <p className="text-gray-400 text-xs font-['Chivo']">Under Review on</p>
                    <p className="text-white font-black font-['Unbounded'] text-sm">Google Play</p>
                  </div>
                  <span className="ml-2 text-[10px] bg-[#4ade80]/20 text-[#4ade80] font-bold font-['Chivo'] px-2 py-1 rounded-full">SOON</span>
                </a>
              </motion.div>
            </div>

            {/* App Screenshots */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="hidden lg:grid grid-cols-2 gap-4"
            >
              {APP_SCREENSHOTS.slice(0, 4).map((src, i) => (
                <div key={i} className={`${i === 0 ? "col-span-2" : ""} relative`}>
                  <img
                    src={src}
                    alt={`NEXRYDE Screenshot ${i + 1}`}
                    data-testid={`download-screenshot-${i}`}
                    className="rounded-2xl w-full shadow-[0_0_20px_rgba(74,222,128,0.1)] border border-white/5"
                  />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* App Features Summary */}
      <section className="py-24 bg-[#060a14]" data-testid="download-features">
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
                  "48-hour free trial after verification",
                  "Live demand heatmap",
                  "Daily, weekly & monthly earnings dashboard",
                  "Performance challenges & badges",
                  "Flexible scheduling — drive anytime",
                  "Driver community tools",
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
