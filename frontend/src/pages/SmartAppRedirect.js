import { useEffect } from "react";

/**
 * /app — smart deep-link splash.
 *
 * Bounces the visitor to the backend /api/app endpoint, preserving UTM params,
 * so the server can detect the platform, log the click, and redirect to either
 * the Play Store (Android) or /download?ios=1 (iOS / desktop).
 *
 * Shareable URL:
 *   https://nexryde.com/app?utm_source=tiktok&utm_campaign=launch
 */
export default function SmartAppRedirect() {
  useEffect(() => {
    const backend = process.env.REACT_APP_BACKEND_URL;
    const qs = window.location.search || "";
    // Use replace so the splash never appears in the user's back stack.
    window.location.replace(`${backend}/api/app${qs}`);
  }, []);

  return (
    <div
      data-testid="smart-redirect-splash"
      className="min-h-screen flex flex-col items-center justify-center bg-[#0a0e1a] text-center px-6"
    >
      <div className="relative mb-8">
        <div className="absolute inset-0 rounded-full bg-[#4ade80]/20 blur-2xl animate-pulse" />
        <div className="relative w-16 h-16 rounded-2xl bg-[#4ade80]/10 border border-[#4ade80]/40 flex items-center justify-center">
          <span className="font-['Unbounded'] font-black text-2xl text-[#4ade80]">N</span>
        </div>
      </div>
      <p
        className="text-white font-['Unbounded'] font-bold text-sm tracking-[0.3em] uppercase mb-3"
        style={{ textShadow: "0 0 20px rgba(74,222,128,0.4)" }}
      >
        Opening NEXRYDE
      </p>
      <p className="text-gray-400 text-sm font-['Chivo']">
        Redirecting you to the Google Play Store…
      </p>
      <div className="mt-8 flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="w-2 h-2 rounded-full bg-[#4ade80] animate-bounce"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  );
}
