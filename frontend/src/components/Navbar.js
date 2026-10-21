import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { PLAY_STORE_URL } from "../config/appLinks";

const LOGO_URL = "https://customer-assets.emergentagent.com/job_nexryde-preview/artifacts/jmnsa9le_%20NEXRYDE.png";
const ICON_URL = "https://customer-assets.emergentagent.com/job_nexryde-preview/artifacts/bsbdyixh_nexryde%20icon.jpeg";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "How It Works", to: "/how-it-works" },
  { label: "Features", to: "/features" },
  { label: "Safety", to: "/safety" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location]);

  return (
    <header
      data-testid="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-2xl bg-[#0a0e1a]/90 border-b border-white/5 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between h-16 sm:h-20">
        {/* Logo */}
        <Link to="/" data-testid="navbar-logo" className="flex items-center gap-2.5">
          <img
            src={ICON_URL}
            alt="NEXRYDE Icon"
            className="h-9 w-9 rounded-xl object-cover flex-shrink-0"
          />
          <span className="font-['Unbounded'] font-black text-lg tracking-tight">
            <span className="text-white">NEX</span><span className="text-[#4ade80]" style={{ textShadow: "0 0 12px rgba(74,222,128,0.7)" }}>RYDE</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav data-testid="desktop-nav" className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              data-testid={`nav-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
              className={`font-['Chivo'] text-sm font-medium transition-colors duration-200 relative group ${
                location.pathname === link.to
                  ? "text-[#4ade80]"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              {link.label}
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-[#4ade80] transition-all duration-300 ${
                location.pathname === link.to ? "w-full" : "w-0 group-hover:w-full"
              }`} />
            </Link>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:block">
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="navbar-cta-button"
            className="bg-[#4ade80] hover:bg-[#22c55e] text-[#0a0e1a] font-black font-['Unbounded'] text-xs py-2.5 px-6 rounded-full transition-all duration-300 hover:shadow-[0_0_25px_rgba(74,222,128,0.5)] active:scale-95"
          >
            Get the App
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          data-testid="mobile-menu-toggle"
          className="md:hidden text-white p-2.5"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            data-testid="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-[#0d1426] border-t border-white/5"
          >
            <nav className="flex flex-col px-4 py-6 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  data-testid={`mobile-nav-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                  className={`text-base font-medium py-3 border-b border-white/5 transition-colors ${
                    location.pathname === link.to ? "text-[#4ade80]" : "text-gray-300"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="mobile-cta-button"
                className="mt-2 min-h-[44px] flex items-center justify-center bg-[#4ade80] text-[#0a0e1a] font-black font-['Unbounded'] text-xs py-3 px-6 rounded-full text-center hover:bg-[#22c55e] transition-all"
              >
                Get the App
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
