// Centralized app store links for NEXRYDE
export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.nexryde.app";

// iOS App Store — now live.
export const APP_STORE_URL = "https://apps.apple.com/app/apple-store/id6766440778";
export const APP_STORE_COMING_SOON = false;

// Ad-tagged referrer links built by the inline tracking script in
// public/index.html when available, so taps/scans still carry UTM attribution.
const PLAY_STORE_QR_TARGET =
  typeof window !== "undefined" && typeof window.nexrydeStoreUrl === "function"
    ? window.nexrydeStoreUrl("android")
    : PLAY_STORE_URL;
export const PLAY_STORE_QR = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&bgcolor=0d1426&color=4ade80&margin=10&data=${encodeURIComponent(
  PLAY_STORE_QR_TARGET
)}`;

export const APP_STORE_QR_TARGET =
  typeof window !== "undefined" && typeof window.nexrydeStoreUrl === "function"
    ? window.nexrydeStoreUrl("ios")
    : APP_STORE_URL;
export const APP_STORE_QR = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&bgcolor=0d1426&color=4ade80&margin=10&data=${encodeURIComponent(
  APP_STORE_QR_TARGET
)}`;
