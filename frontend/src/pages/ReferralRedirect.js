import { useEffect } from "react";
import { useParams } from "react-router-dom";

/**
 * /r/:code — driver invite-link forwarder.
 *
 * nexrydeapp.com cannot do a true server-side 302 for this path (only /api/*
 * routes to the backend; everything else is served by the React app), so we
 * bounce the visitor client-side instead, preserving the code exactly as
 * typed in the URL.
 *
 * Shareable URL:
 *   https://nexrydeapp.com/r/EMEKA14  ->  https://nexryde-ui.emergent.host/r/EMEKA14
 */
export default function ReferralRedirect() {
  const { code } = useParams();

  useEffect(() => {
    const target = "https://nexryde-ui.emergent.host/r/" + encodeURIComponent(code || "");
    // Use replace so this splash never appears in the user's back stack.
    window.location.replace(target);
  }, [code]);

  return (
    <div
      data-testid="referral-redirect-splash"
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
        Taking you to your driver's invite…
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
