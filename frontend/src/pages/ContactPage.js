import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Mail, Phone, Globe, MapPin, CheckCircle, Send } from "lucide-react";
import { RevealSection, SectionLabel, ParticleBackground } from "../components/UIHelpers";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      const res = await axios.post(`${BACKEND_URL}/api/contact`, form);
      setSuccess(res.data.message);
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      setError("Something went wrong. Please try again or email us directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#0a0e1a] pt-20" data-testid="contact-page">
      {/* Hero */}
      <section className="relative py-24 neon-grid overflow-hidden">
        <ParticleBackground />
        <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full bg-[#4ade80]/5 blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 text-center">
          <RevealSection>
            <SectionLabel text="Contact Us" />
            <h1 className="font-['Unbounded'] font-black text-4xl sm:text-5xl lg:text-6xl text-white mb-6 leading-tight">
              Let's{" "}
              <span className="text-[#4ade80]" style={{ textShadow: "0 0 30px rgba(74,222,128,0.6)" }}>
                Talk
              </span>
            </h1>
            <p className="text-gray-300 font-['Chivo'] text-lg max-w-xl mx-auto leading-relaxed">
              Have a question, feedback, or partnership idea? We'd love to hear from you.
            </p>
          </RevealSection>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-24" data-testid="contact-main">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Contact Form */}
            <RevealSection className="lg:col-span-7">
              <div className="bg-[#0d1426] border border-white/5 rounded-2xl p-8 sm:p-10">
                <h2 className="font-['Unbounded'] font-bold text-xl sm:text-2xl text-white mb-2">
                  Send Us a Message
                </h2>
                <p className="text-gray-400 font-['Chivo'] text-sm mb-8">
                  Fill in the form and we'll get back to you within 24 hours.
                </p>
                <form onSubmit={handleSubmit} data-testid="contact-form" className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-300 mb-2 block font-['Chivo']">
                        Full Name <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                        data-testid="contact-name-input"
                        className="w-full bg-[#0a0e1a] border border-white/10 text-white rounded-xl px-4 py-3.5 focus:border-[#4ade80] focus:ring-1 focus:ring-[#4ade80] outline-none transition-all font-['Chivo'] text-sm placeholder:text-gray-600"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-300 mb-2 block font-['Chivo']">
                        Email Address <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="you@example.com"
                        data-testid="contact-email-input"
                        className="w-full bg-[#0a0e1a] border border-white/10 text-white rounded-xl px-4 py-3.5 focus:border-[#4ade80] focus:ring-1 focus:ring-[#4ade80] outline-none transition-all font-['Chivo'] text-sm placeholder:text-gray-600"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-300 mb-2 block font-['Chivo']">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+234 800 000 0000"
                      data-testid="contact-phone-input"
                      className="w-full bg-[#0a0e1a] border border-white/10 text-white rounded-xl px-4 py-3.5 focus:border-[#4ade80] focus:ring-1 focus:ring-[#4ade80] outline-none transition-all font-['Chivo'] text-sm placeholder:text-gray-600"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-300 mb-2 block font-['Chivo']">
                      Message <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      placeholder="Tell us how we can help you..."
                      rows={5}
                      data-testid="contact-message-input"
                      className="w-full bg-[#0a0e1a] border border-white/10 text-white rounded-xl px-4 py-3.5 focus:border-[#4ade80] focus:ring-1 focus:ring-[#4ade80] outline-none transition-all font-['Chivo'] text-sm placeholder:text-gray-600 resize-none"
                    />
                  </div>

                  {success && (
                    <div data-testid="contact-success" className="flex items-center gap-2 text-[#4ade80] text-sm font-['Chivo'] bg-[#4ade80]/10 border border-[#4ade80]/20 rounded-xl px-4 py-3">
                      <CheckCircle size={16} /> {success}
                    </div>
                  )}
                  {error && (
                    <div data-testid="contact-error" className="text-red-400 text-sm font-['Chivo'] bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-3">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    data-testid="contact-submit-btn"
                    className="w-full flex items-center justify-center gap-2 bg-[#4ade80] hover:bg-[#22c55e] text-[#0a0e1a] font-black font-['Unbounded'] text-sm py-4 px-8 rounded-xl transition-all duration-300 hover:shadow-[0_0_25px_rgba(74,222,128,0.4)] active:scale-95 disabled:opacity-60"
                  >
                    <Send size={16} />
                    {loading ? "Sending..." : "Send Message"}
                  </button>
                </form>
              </div>
            </RevealSection>

            {/* Contact Info */}
            <RevealSection className="lg:col-span-5" delay={0.2}>
              <div className="space-y-6">
                <div className="bg-[#0d1426] border border-white/5 rounded-2xl p-6" data-testid="contact-info-card">
                  <h3 className="font-['Unbounded'] font-bold text-lg text-white mb-6">Contact Information</h3>
                  <div className="space-y-5">
                    <a href="mailto:admoblordgroup@gmail.com" data-testid="contact-email-link" className="flex items-start gap-4 group">
                      <div className="w-10 h-10 rounded-xl bg-[#4ade80]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#4ade80]/20 transition-colors">
                        <Mail size={18} className="text-[#4ade80]" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 font-['Chivo'] mb-0.5">Email</p>
                        <p className="text-sm text-gray-300 group-hover:text-white transition-colors font-['Chivo']">admoblordgroup@gmail.com</p>
                      </div>
                    </a>
                    <a href="tel:+2348108899392" data-testid="contact-phone-link" className="flex items-start gap-4 group">
                      <div className="w-10 h-10 rounded-xl bg-[#4ade80]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#4ade80]/20 transition-colors">
                        <Phone size={18} className="text-[#4ade80]" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 font-['Chivo'] mb-0.5">Phone</p>
                        <p className="text-sm text-gray-300 group-hover:text-white transition-colors font-['Chivo']">+234 810 889 9392</p>
                      </div>
                    </a>
                    <a href="https://www.admoblordgroup.com" target="_blank" rel="noopener noreferrer" data-testid="contact-website-link" className="flex items-start gap-4 group">
                      <div className="w-10 h-10 rounded-xl bg-[#4ade80]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#4ade80]/20 transition-colors">
                        <Globe size={18} className="text-[#4ade80]" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 font-['Chivo'] mb-0.5">Website</p>
                        <p className="text-sm text-gray-300 group-hover:text-white transition-colors font-['Chivo']">www.admoblordgroup.com</p>
                      </div>
                    </a>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-[#4ade80]/10 flex items-center justify-center flex-shrink-0">
                        <MapPin size={18} className="text-[#4ade80]" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 font-['Chivo'] mb-0.5">Available In</p>
                        <p className="text-sm text-white font-bold font-['Chivo']">All Cities of Nigeria</p>
                        <p className="text-xs text-gray-500 font-['Chivo'] mt-0.5">36 States + FCT — Nationwide</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Legal Links Card */}
                <div className="bg-[#0d1426] border border-white/5 rounded-2xl p-6" data-testid="legal-links-card">
                  <h3 className="font-['Unbounded'] font-bold text-base text-white mb-4">Legal & Support</h3>
                  <div className="space-y-3">
                    <a
                      href="https://nexryde-backend-993913300770.us-central1.run.app/privacy-policy"
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="contact-privacy-link"
                      className="flex items-center justify-between text-sm text-gray-400 hover:text-[#4ade80] transition-colors font-['Chivo'] py-2 border-b border-white/5"
                    >
                      Privacy Policy <span className="text-xs text-gray-600">→</span>
                    </a>
                    <a
                      href="https://nexryde-backend-993913300770.us-central1.run.app/terms-of-service"
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="contact-terms-link"
                      className="flex items-center justify-between text-sm text-gray-400 hover:text-[#4ade80] transition-colors font-['Chivo'] py-2 border-b border-white/5"
                    >
                      Terms of Service <span className="text-xs text-gray-600">→</span>
                    </a>
                    <a
                      href="https://nexryde-backend-993913300770.us-central1.run.app/support-page"
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="contact-support-link"
                      className="flex items-center justify-between text-sm text-gray-400 hover:text-[#4ade80] transition-colors font-['Chivo'] py-2"
                    >
                      Support Center <span className="text-xs text-gray-600">→</span>
                    </a>
                  </div>
                </div>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>
    </div>
  );
}
