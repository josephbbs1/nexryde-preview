// Centralized app store links for NEXRYDE
export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.nexryde.app";

// iOS App Store — still coming soon. When live, set to the real App Store URL.
export const APP_STORE_URL = null;
export const APP_STORE_COMING_SOON = true;

// QR code pointing straight to the Play Store listing (for Download page).
// Uses the ad-tagged referrer link built by the inline tracking script in
// public/index.html when available, so scans still carry UTM attribution.
const PLAY_STORE_QR_TARGET =
  typeof window !== "undefined" && typeof window.nexrydeStoreUrl === "function"
    ? window.nexrydeStoreUrl("android")
    : PLAY_STORE_URL;
export const PLAY_STORE_QR = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&bgcolor=0d1426&color=4ade80&margin=10&data=${encodeURIComponent(
  PLAY_STORE_QR_TARGET
)}`;
