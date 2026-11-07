import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Globe, Facebook, Instagram, Twitter, Apple } from "lucide-react";
import { PLAY_STORE_URL, APP_STORE_URL } from "../config/appLinks";

const ICON_URL = "https://customer-assets.emergentagent.com/job_nexryde-preview/artifacts/bsbdyixh_nexryde%20icon.jpeg";

// TikTok SVG (not in lucide-react)
function TikTokIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.31 6.31 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.16 8.16 0 004.77 1.52V6.78a4.85 4.85 0 01-1-.09z"/>
    </svg>
  );
}

const socialLinks = [
  { icon: Facebook, href: "https://facebook.com/nexryde", label: "Facebook", color: "#1877f2" },
  { icon: Instagram, href: "https://instagram.com/nexryde", label: "Instagram", color: "#e1306c" },
  { icon: TikTokIcon, href: "https://tiktok.com/@nexryde", label: "TikTok", color: "#ffffff" },
  { icon: Twitter, href: "https://twitter.com/nexryde", label: "Twitter / X", color: "#1d9bf0" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer data-testid="footer" className="bg-[#060a14] border-t border-white/5 pt-12 sm:pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-2.5 mb-4">
              <img src={ICON_URL} alt="NEXRYDE Icon" className="h-10 w-10 rounded-xl object-cover flex-shrink-0" />
              <span className="font-['Unbounded'] font-black text-xl tracking-tight">
                <span className="text-white">NEX</span><span className="text-[#4ade80]" style={{ textShadow: "0 0 12px rgba(74,222,128,0.7)" }}>RYDE</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 font-['Chivo']">
              Nigeria's driver-first ride hailing app. Book affordable rides or drive and keep 100% of your earnings.
            </p>
            <div className="flex flex-col gap-2">
              <a href="mailto:admoblordgroup@gmail.com" data-testid="footer-email" className="flex items-center gap-2 min-h-[44px] md:min-h-0 text-sm text-gray-400 hover:text-[#4ade80] transition-colors">
                <Mail size={14} className="text-[#4ade80]" />
                admoblordgroup@gmail.com
              </a>
              <a href="tel:+2348089297811" data-testid="footer-phone" className="flex items-center gap-2 min-h-[44px] md:min-h-0 text-sm text-gray-400 hover:text-[#4ade80] transition-colors">
                <Phone size={14} className="text-[#4ade80]" />
                +234 808 929 7811
              </a>
            </div>

            {/* Social Media */}
            <div className="mt-6">
              <p className="text-xs text-gray-500 font-['Chivo'] uppercase tracking-widest mb-3">Follow Us</p>
              <div className="flex items-center gap-2">
                {socialLinks.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid={`footer-social-${s.label.toLowerCase().replace(/\s+\/\s+|\s+/g, "-")}`}
                    aria-label={s.label}
                    className="w-11 h-11 md:w-9 md:h-9 rounded-xl bg-[#0d1426] border border-white/5 hover:border-[#4ade80]/40 flex items-center justify-center text-gray-400 hover:text-white transition-all duration-200 hover:scale-110"
                  >
                    <s.icon size={16} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <h4 className="font-['Unbounded'] text-sm font-bold text-white mb-4">Company</h4>
            <ul className="flex flex-col gap-0 md:gap-3">
              {[
                { label: "Home", to: "/" },
                { label: "About Us", to: "/about" },
                { label: "How It Works", to: "/how-it-works" },
                { label: "Features", to: "/features" },
                { label: "Safety", to: "/safety" },
                { label: "Blog", to: "/blog" },
                { label: "Contact", to: "/contact" },
              ].map(link => (
                <li key={link.to}>
                  <Link to={link.to} data-testid={`footer-nav-${link.label.toLowerCase().replace(/\s+/g, "-")}`} className="inline-flex items-center min-h-[44px] md:min-h-0 text-sm text-gray-400 hover:text-[#4ade80] transition-colors font-['Chivo']">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* App Links */}
          <div className="md:col-span-3">
            <h4 className="font-['Unbounded'] text-sm font-bold text-white mb-4">Get the App</h4>
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="footer-playstore-link"
              className="inline-flex items-center gap-3 bg-[#0d1426] border border-[#4ade80]/30 hover:border-[#4ade80] rounded-xl px-4 py-3 transition-all duration-300 mb-3 w-full hover:shadow-[0_0_20px_rgba(74,222,128,0.2)]"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
                <path d="M3.18 23.76c.3.17.65.17.96 0L16.5 16.5 12.5 12.5 3.18 23.76z" fill="#4ade80"/>
                <path d="M20.84 10.19a1.5 1.5 0 000-2.38L17.5 5.92l-4.5 4.5 4.5 4.5 3.34-1.89c.32-.18.5-.52.5-.84z" fill="#3b82f6"/>
                <path d="M2.48.24a1.5 1.5 0 00-.48 1.14v21.24c0 .44.17.84.48 1.14L12.5 13.5 2.48.24z" fill="#22c55e"/>
                <path d="M3.18.24L12.5 9.5l4-4L4.14.07a1 1 0 00-.96.17z" fill="#1d4ed8"/>
              </svg>
              <div>
                <p className="text-[10px] text-gray-400 font-['Chivo']">Get it on</p>
                <p className="text-sm font-bold text-white font-['Unbounded']">Google Play</p>
              </div>
              <span className="ml-auto text-[10px] bg-[#4ade80]/15 text-[#4ade80] font-bold font-['Chivo'] px-2 py-1 rounded-full">LIVE</span>
            </a>
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="footer-appstore-link"
              className="inline-flex items-center gap-3 bg-[#0d1426] border border-white/10 hover:border-[#4ade80]/50 rounded-xl px-4 py-3 mb-3 w-full transition-all duration-300 hover:shadow-[0_0_20px_rgba(74,222,128,0.15)]"
            >
              <Apple size={22} className="text-gray-200" />
              <div>
                <p className="text-[10px] text-gray-400 font-['Chivo']">Download on the</p>
                <p className="text-sm font-bold text-white font-['Unbounded']">App Store</p>
              </div>
              <span className="ml-auto text-[10px] bg-[#4ade80]/15 text-[#4ade80] font-bold font-['Chivo'] px-2 py-1 rounded-full">LIVE</span>
            </a>
            <div className="mt-4">
              <p className="text-xs text-[#4ade80] font-['Unbounded'] tracking-widest uppercase mb-2">Available Nationwide</p>
              <p className="text-sm text-gray-400 font-['Chivo'] mb-1">
                Every city across all 36 states + FCT
              </p>
              {["Lagos", "Abuja", "Port Harcourt", "Kano", "+ more"].map(city => (
                <p key={city} className="flex items-center gap-2 text-xs text-gray-500 font-['Chivo'] mb-0.5">
                  <MapPin size={10} className="text-[#4ade80]" /> {city}
                </p>
              ))}
            </div>
          </div>

          {/* Legal */}
          <div className="md:col-span-3">
            <h4 className="font-['Unbounded'] text-sm font-bold text-white mb-4">Legal</h4>
            <ul className="flex flex-col gap-0 md:gap-3">
              <li>
                <a href="https://nexryde-ui.emergent.host/privacy-policy" target="_blank" rel="noopener noreferrer" data-testid="footer-privacy-link" className="inline-flex items-center min-h-[44px] md:min-h-0 text-sm text-gray-400 hover:text-[#4ade80] transition-colors font-['Chivo']">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="https://nexryde-ui.emergent.host/terms-of-service" target="_blank" rel="noopener noreferrer" data-testid="footer-terms-link" className="inline-flex items-center min-h-[44px] md:min-h-0 text-sm text-gray-400 hover:text-[#4ade80] transition-colors font-['Chivo']">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="https://nexryde-ui.emergent.host/support-page" target="_blank" rel="noopener noreferrer" data-testid="footer-support-link" className="inline-flex items-center min-h-[44px] md:min-h-0 text-sm text-gray-400 hover:text-[#4ade80] transition-colors font-['Chivo']">
                  Support Center
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500 font-['Chivo']">
            &copy; {year} ADMOBLORDGROUP. All rights reserved.
          </p>
          <p className="text-xs text-gray-600 font-['Chivo']">
            NEXRYDE — Ride Smart. Ride Safe.
          </p>
        </div>
      </div>
    </footer>
  );
}
