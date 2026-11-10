import "./App.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import HowItWorksPage from "./pages/HowItWorksPage";
import SafetyPage from "./pages/SafetyPage";
import DownloadPage from "./pages/DownloadPage";
import ContactPage from "./pages/ContactPage";
import SmartAppRedirect from "./pages/SmartAppRedirect";
import ReferralRedirect from "./pages/ReferralRedirect";
import FeaturesPage from "./pages/FeaturesPage";
import BlogListPage from "./pages/BlogListPage";
import BlogPostPage from "./pages/BlogPostPage";

// Permanently remove the injected badge
function useBadgeRemover() {
  useEffect(() => {
    const remove = () => {
      const badge = document.getElementById("emergent-badge");
      if (badge) badge.remove();
    };
    remove();
    const observer = new MutationObserver(remove);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function AppLayout() {
  useBadgeRemover();
  const { pathname } = useLocation();
  // Home page ("/"), the splash screen ("/app"), and driver invite links
  // ("/r/:code") ship their own standalone (or no) header/footer, so the
  // shared site Navbar/Footer are hidden on those routes.
  const hideSharedChrome = pathname === "/app" || pathname === "/" || pathname.startsWith("/r/");

  return (
    <div className="App min-h-screen bg-[#0a0e1a]">
      <ScrollToTop />
      {!hideSharedChrome && <Navbar />}
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/safety" element={<SafetyPage />} />
          <Route path="/download" element={<DownloadPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/blog" element={<BlogListPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/app" element={<SmartAppRedirect />} />
          <Route path="/r/:code" element={<ReferralRedirect />} />
        </Routes>
      </main>
      {!hideSharedChrome && <Footer />}
    </div>
  );
}

function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <AppLayout />
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
