// NEXRYDE — Canonical feature catalog (62 features in 9 tiers + 20 Free Trips onboarding)
// Single source of truth. Update features here, the site auto-reflects.
import {
  Car, Navigation, Clock, Route, WifiOff, History, Star,
  TrendingUp, ShieldCheck, Banknote, Award, Wallet, Scale, BarChart3,
  Fingerprint, Scan, VolumeX, Smartphone, Eye, PhoneCall, Radar,
  Video, Lock, KeyRound, UserX, CreditCard,
  UserCheck, Car as CarIcon, ShieldAlert, KeySquare,
  FileCheck, FileDigit, FileText, Download,
  Contact, Bell, Share2, ClipboardList,
  Home, Mic, Smile, Accessibility, CalendarClock, Heart, MapPin, Settings,
  Trophy, BookOpenText, Newspaper, Gift, BarChart, Sparkles, Share,
  Landmark, Send, Receipt, Phone, Percent, Activity, Brain,
  Rocket
} from "lucide-react";

export const TIERS = [
  {
    id: "core",
    label: "Core Ride Features",
    short: "Core",
    color: "#4ade80",
    icon: Car,
    desc: "The essentials that make every ride smart and seamless.",
    features: [
      { icon: Car, title: "Book a Ride", desc: "Tap to instantly book a ride with real-time driver matching." },
      { icon: Navigation, title: "Live Tracking", desc: "Track your driver in real-time with GPS location updates." },
      { icon: Clock, title: "ETA Display", desc: "Accurate estimated time of arrival for every trip." },
      { icon: Route, title: "AI Routes", desc: "Intelligent route optimization avoids traffic and saves time." },
      { icon: WifiOff, title: "Offline Mode", desc: "Book rides even without a stable internet connection." },
      { icon: History, title: "Ride History", desc: "Full history of past rides with receipts, routes, and details." },
      { icon: Star, title: "Driver Rating", desc: "Rate drivers after each ride — 1-5 stars with optional comments." },
    ],
  },
  {
    id: "earnings",
    label: "Driver Fairness & Earnings",
    short: "Earnings",
    color: "#4ade80",
    icon: TrendingUp,
    desc: "Built for Nigerian drivers. Keep every naira you earn.",
    features: [
      { icon: TrendingUp, title: "Zero Commission", desc: "Drivers keep 100% of earnings — no per-trip platform fees." },
      { icon: ShieldCheck, title: "Anti-Surge Protection", desc: "Automatic price cap during peak hours keeps fares fair." },
      { icon: Banknote, title: "Salary Mode", desc: "Guaranteed minimum daily earnings for drivers who hit targets." },
      { icon: Award, title: "NEXRYDE Score", desc: "Driver reputation score based on performance & consistency." },
      { icon: Wallet, title: "Earnings Vault", desc: "Secure in-app savings account for your ride earnings." },
      { icon: Scale, title: "Fair Rating System", desc: "Transparent criteria — no arbitrary penalties from passengers." },
      { icon: BarChart3, title: "Trip Analytics", desc: "Detailed breakdown of earnings, distance, time, and tips." },
    ],
  },
  {
    id: "safety",
    label: "Safety Features",
    short: "Safety",
    color: "#ef4444",
    icon: ShieldAlert,
    desc: "12 layers of protection on every single trip.",
    features: [
      { icon: Fingerprint, title: "Biometric Trip Lock", desc: "Fingerprint or face verification required to start every ride." },
      { icon: Scan, title: "Face Match Verification", desc: "Verify the driver in front of you matches their profile photo." },
      { icon: VolumeX, title: "Silent Danger Mode", desc: "One-shake silent emergency alert — no sound, no warning to attacker." },
      { icon: Smartphone, title: "Panic Shake", desc: "Shake your phone to instantly trigger an emergency response." },
      { icon: Eye, title: "Trip Witness", desc: "Share live trip details with trusted emergency contacts." },
      { icon: PhoneCall, title: "Police Connect", desc: "One-tap emergency call to police with your precise location." },
      { icon: Radar, title: "Anti-Robbery Mode", desc: "Automatic alert if the driver deviates from the expected route." },
      { icon: Video, title: "Black Box Recording", desc: "Automatic trip recording for safety, compliance & disputes." },
      { icon: Lock, title: "Account Fortress", desc: "Multi-layer account security with end-to-end encryption." },
      { icon: KeyRound, title: "Biometric Withdrawal", desc: "Fingerprint required for any wallet withdrawal." },
      { icon: UserX, title: "Ghost Driver Protection", desc: "Prevents unauthorized access to driver accounts." },
      { icon: CreditCard, title: "SIM Protection", desc: "Instant alert if your SIM card is swapped or changed." },
    ],
  },
  {
    id: "security",
    label: "Security & Verification",
    short: "Security",
    color: "#3b82f6",
    icon: UserCheck,
    desc: "Verified drivers. Verified vehicles. Encrypted everything.",
    features: [
      { icon: UserCheck, title: "Driver Verification", desc: "Government ID + full background check before first ride." },
      { icon: CarIcon, title: "Vehicle Verification", desc: "License plate + vehicle inspection verified on file." },
      { icon: Fingerprint, title: "Biometric Authentication", desc: "Fingerprint or face login for all users — every time." },
      { icon: Lock, title: "End-to-End Encryption", desc: "All data encrypted in transit and at rest." },
      { icon: KeySquare, title: "Two-Factor Authentication", desc: "SMS + in-app verification on every sensitive action." },
    ],
  },
  {
    id: "legal",
    label: "Legal & Protection",
    short: "Legal",
    color: "#3b82f6",
    icon: FileCheck,
    desc: "Drivers legally protected. Disputes fairly reconstructed.",
    features: [
      { icon: FileCheck, title: "Black Shield", desc: "Legal protection for drivers against false accusations." },
      { icon: Brain, title: "Incident Reconstruction", desc: "AI-powered analysis of disputes using trip data." },
      { icon: Download, title: "Data Export", desc: "Download all personal data any time — GDPR compliant." },
      { icon: FileText, title: "Documentation", desc: "Automatic trip documentation for legal purposes." },
    ],
  },
  {
    id: "emergency",
    label: "Emergency Features",
    short: "Emergency",
    color: "#ef4444",
    icon: Bell,
    desc: "One tap. Help is on the way.",
    features: [
      { icon: Contact, title: "Emergency Contacts", desc: "Add trusted contacts who get alerted if you need help." },
      { icon: Bell, title: "SOS Button", desc: "One-tap emergency alert fired to all your contacts and our safety team." },
      { icon: Share2, title: "Location Sharing", desc: "Real-time location automatically shared with emergency contacts." },
      { icon: ClipboardList, title: "Emergency History", desc: "Complete log of every alert and how it was resolved." },
    ],
  },
  {
    id: "convenience",
    label: "Convenience Features",
    short: "Convenience",
    color: "#4ade80",
    icon: Sparkles,
    desc: "Small touches that make daily rides effortless.",
    features: [
      { icon: Home, title: "Estate Gate Codes", desc: "Save your estate gate code once. When a driver arrives, the code appears in their app so they can show it to security — no calls or explanations needed." },
      { icon: Mic, title: "Voice Booking", desc: "Book rides hands-free using natural voice commands." },
      { icon: Smile, title: "Mood-Based Rides", desc: "Pick ride type based on your mood — party, chill, or work." },
      { icon: Accessibility, title: "Disability Mode", desc: "Accessible interface and ride options for riders with disabilities." },
      { icon: CalendarClock, title: "Scheduled Rides", desc: "Book rides up to 48 hours in advance." },
      { icon: Heart, title: "Preferred Driver", desc: "Mark favorite drivers and request them again." },
      { icon: MapPin, title: "Favorite Locations", desc: "Save home, work, and other frequent addresses." },
      { icon: Settings, title: "Quick Settings", desc: "Customize preferences, themes, and shortcuts instantly." },
    ],
  },
  {
    id: "community",
    label: "Community & Social",
    short: "Community",
    color: "#a855f7",
    icon: Trophy,
    desc: "Recognition, rewards, and a thriving driver community.",
    features: [
      { icon: Trophy, title: "Driver of the Month", desc: "Recognition and cash rewards for top-performing drivers." },
      { icon: BookOpenText, title: "Community Stories", desc: "Share ride experiences, tips, and memorable photos." },
      { icon: Newspaper, title: "Community Feed", desc: "See stories and updates from fellow NEXRYDE users." },
      { icon: Gift, title: "Referral Program", desc: "Earn real cash rewards for referring friends and drivers." },
      { icon: BarChart, title: "Leaderboard", desc: "Compete with other drivers for prizes and bragging rights." },
      { icon: Sparkles, title: "Community Events", desc: "Special challenges, bonuses, and meetups for users." },
      { icon: Share, title: "Social Sharing", desc: "Share rides, achievements, and milestones on social media." },
    ],
  },
  {
    id: "financial",
    label: "Financial & Advanced",
    short: "Financial",
    color: "#f59e0b",
    icon: Wallet,
    desc: "Your wallet is a bank. Your car is a smart machine.",
    features: [
      { icon: Landmark, title: "Wallet as Bank", desc: "Use your NEXRYDE wallet for every financial transaction." },
      { icon: Send, title: "Send Money", desc: "Transfer money to other NEXRYDE users instantly — free." },
      { icon: Receipt, title: "Pay Bills", desc: "Utilities, subscriptions, and rent — all from the app." },
      { icon: Phone, title: "Buy Airtime", desc: "Top-up phone airtime across all Nigerian networks." },
      { icon: Percent, title: "Earn Interest", desc: "Earn monthly interest on your wallet balance." },
      { icon: Activity, title: "Vehicle Health Monitoring", desc: "Track maintenance, mileage & health of your vehicle." },
      { icon: Brain, title: "Predictive Demand", desc: "AI predicts high-demand zones so drivers pre-position." },
    ],
  },
];

export const ONBOARDING = {
  id: "onboarding",
  label: "20 Free Trips",
  tagline: "Earn Real Money. Zero Risk. Zero Commission.",
  icon: Rocket,
  color: "#4ade80",
  highlights: [
    "Complete 20 trips — keep 100% of everything you earn",
    "No upfront payment required — start driving the day you're verified",
    "Earn ₦30,000 – ₦50,000+ during your trial period",
    "Full access to all 62 features from day one",
    "Didn't hit 20 trips? Get an automatic 7-day extension",
    "Drive with confidence before any commission ever kicks in",
  ],
  phases: [
    {
      step: "Phase 1",
      title: "20 Free Trips",
      desc: "Complete up to 20 trips, 100% commission-free. Full feature access. Earn real money while you test NEXRYDE.",
    },
    {
      step: "Phase 2",
      title: "Trial Review",
      desc: "Completed 20 trips? Commission remains 0% — you simply continue. Didn't hit 20? Automatic 7-day extension.",
    },
    {
      step: "Phase 3",
      title: "7-Day Extension",
      desc: "Still 100% commission-free. Full features. Finish your remaining free trips, then keep earning.",
    },
  ],
};

// Quick totals (computed once at import)
export const FEATURE_COUNTS = TIERS.reduce(
  (acc, t) => {
    acc.total += t.features.length;
    acc.byTier.push({ id: t.id, label: t.label, count: t.features.length, color: t.color });
    return acc;
  },
  { total: 0, byTier: [] }
);
