// NEXRYDE Blog — canonical post catalog.
// Each post is a JS object with a `body` array of block-level nodes
// so we get full control over SEO headings, internal links, images,
// and structured content — without pulling in a heavyweight CMS.

export const BLOG_POSTS = [
  {
    slug: "nexryde-launches-nigeria-may-2026",
    title:
      "NEXRYDE Officially Launches in Nigeria — The Driver-First Ride-Hailing Revolution Has Arrived",
    excerpt:
      "After years of drivers being squeezed by commissions and riders dealing with surge prices, a new Nigerian-built ride-hailing app is here. NEXRYDE launched on May 1st, 2026 with 0% commission, 20 free trips for new drivers, and 62 features — including 12 safety tools. Here's why NEXRYDE is the biggest shake-up Nigerian mobility has ever seen.",
    heroImage: "/blog/nexryde-launch/hero.jpg",
    heroAlt:
      "Nigerian NEXRYDE driver standing next to his car in Lagos at golden hour — the official launch of NEXRYDE ride-hailing app on May 1, 2026",
    author: "NEXRYDE Editorial",
    authorRole: "Staff",
    publishedAt: "2026-05-01T09:00:00+01:00",
    readMinutes: 9,
    category: "Company News",
    tags: [
      "NEXRYDE launch",
      "Nigerian ride-hailing app",
      "driver-first ride app",
      "0% commission Nigeria",
      "inDrive alternative",
      "Bolt alternative Nigeria",
      "Uber alternative Nigeria",
      "Rida alternative",
      "ride-hailing Nigeria 2026",
    ],
    seo: {
      title:
        "NEXRYDE Launches May 1, 2026 — Nigeria's #1 Driver-First Ride-Hailing App",
      description:
        "NEXRYDE is officially live in Nigeria from May 1, 2026. 0% commission for drivers, 20 free trips for new drivers, 12 safety features, and 62 total features. Why NEXRYDE is better than Bolt, Uber, inDrive & Rida for Nigerian drivers and riders.",
      keywords: [
        "NEXRYDE",
        "NEXRYDE launch",
        "NEXRYDE Nigeria",
        "Nigerian ride-hailing app",
        "Nigerian ride app",
        "best ride-hailing app Nigeria 2026",
        "driver-first ride app Nigeria",
        "0% commission ride app Nigeria",
        "20 free trips NEXRYDE",
        "Bolt alternative Nigeria",
        "Uber alternative Nigeria",
        "inDrive alternative Nigeria",
        "Rida alternative",
        "ride-hailing Lagos",
        "Abuja ride app",
        "Nigerian driver earnings",
      ],
    },
    body: [
      {
        type: "lead",
        text: "May 1st, 2026 is the day Nigerian mobility changed forever. NEXRYDE — Nigeria's first truly driver-first ride-hailing app — is officially live on the Google Play Store, and it's already being hailed as the app Nigerian drivers have been praying for.",
      },
      {
        type: "p",
        text: "For years, Nigerian drivers have carried the weight of ride-hailing on their backs. They drive long hours, dodge bad roads, fuel their own vehicles, and maintain their cars — only to watch 15% to 25% of every single trip get siphoned off in commissions by foreign-owned platforms. Riders, on the other side, get hit with surge prices that triple on rainy days or during rush hour, and often can't even speak directly to the person driving them.",
      },
      {
        type: "p",
        text: "NEXRYDE was built in Nigeria, for Nigeria, to fix all of that in a single app. No gimmicks. No per-trip commission. No surge rip-offs. Just a fair marketplace between riders and drivers, backed by AI, serious safety infrastructure, and a wallet that doubles as a bank.",
      },
      {
        type: "h2",
        text: "Why NEXRYDE Exists — What Nigerian Drivers Have Been Suffering",
      },
      {
        type: "p",
        text: "Walk up to any driver on a Bolt, Uber, inDrive, or Rida queue at Murtala Muhammed Airport, and ask them a simple question: \"How's business?\" The honest answers will break your heart.",
      },
      {
        type: "ul",
        items: [
          "Commissions of 15–25% on every completed trip — before the driver pays for fuel, car maintenance, or data.",
          "Surge pricing that angers riders but rarely translates to meaningful extra earnings for drivers.",
          "Unfair ratings systems where one aggrieved passenger can crash a driver's score and cost them access to the platform.",
          "No legal protection when a rider falsely accuses a driver of an incident.",
          "Zero job security — the platform can deactivate a driver's account at any moment with no proper review process.",
          "Earnings that are locked inside the app with slow payouts and no way to save, earn interest, or send money.",
        ],
      },
      {
        type: "p",
        text: "Meanwhile, the foreign owners of these apps repatriate millions of dollars in commissions every single year — money that could be staying in Nigeria, in the hands of Nigerian drivers, and in the Nigerian economy.",
      },
      {
        type: "p",
        text: "NEXRYDE is the correction.",
      },
      {
        type: "h2",
        text: "What NEXRYDE Does Differently — The Core Promise",
      },
      {
        type: "image",
        src: "/blog/nexryde-launch/driver-earnings.jpg",
        alt: "Nigerian NEXRYDE driver counting Naira cash with his smartphone showing 100% earnings kept — zero commission Nigerian ride-hailing app",
        caption:
          "Every naira stays with the driver. NEXRYDE is 0% commission on every single trip — forever.",
      },
      {
        type: "p",
        text: "NEXRYDE is built around one non-negotiable principle: drivers keep 100% of every fare. There is no per-trip cut. Not now. Not after three months. Not after a million trips.",
      },
      {
        type: "p",
        text: "Here's the driver experience at launch:",
      },
      {
        type: "ol",
        items: [
          "<strong>20 Free Trips for New Drivers.</strong> Every verified new driver gets their first 20 trips completely commission-free — keep ₦30,000 to ₦50,000+ in your first week. Didn't hit 20 trips? We automatically extend the trial by 7 more days. You pay the platform only after you've already started earning.",
          "<strong>0% Commission, Always.</strong> After the free trial, drivers pay a simple flat monthly subscription and keep every naira of every fare. That's it.",
          "<strong>Salary Mode.</strong> Hit your daily target and NEXRYDE guarantees a minimum daily income — something no other Nigerian ride app offers.",
          "<strong>Anti-Surge Protection.</strong> Prices are automatically capped during peak hours so riders don't get fleeced and drivers don't get blamed.",
          "<strong>Earnings Vault.</strong> A secure in-app savings account where drivers can park earnings, earn monthly interest, and send money to other users instantly.",
          "<strong>Black Shield Legal Protection.</strong> If a rider ever files a false accusation, NEXRYDE's AI-powered Incident Reconstruction uses trip data to reconstruct what actually happened — and our legal team backs the driver up.",
        ],
      },
      {
        type: "h2",
        text: "Safety That Actually Works — 12 Features on Every Trip",
      },
      {
        type: "image",
        src: "/blog/nexryde-launch/rider-safety.jpg",
        alt: "Young Nigerian woman in back seat checking NEXRYDE app showing SOS button, driver verification and live trip tracking — safest ride-hailing app in Nigeria",
        caption:
          "12 safety layers on every trip. The SOS button, Silent Danger Mode, and Panic Shake are accessible at all times.",
      },
      {
        type: "p",
        text: "Safety in Nigerian ride-hailing has historically meant a single SOS button and a prayer. NEXRYDE changes that completely with <strong>12 dedicated safety features</strong> that work together on every trip:",
      },
      {
        type: "ul",
        items: [
          "<strong>Biometric Trip Lock</strong> — fingerprint or face verification required to start any ride.",
          "<strong>Face Match Verification</strong> — confirms the driver in front of you matches the profile photo.",
          "<strong>Silent Danger Mode</strong> — one-shake silent emergency alert that never warns the attacker.",
          "<strong>Panic Shake</strong> — shake the phone to trigger instant emergency response.",
          "<strong>Trip Witness</strong> — live trip details shared in real time with trusted contacts.",
          "<strong>Police Connect</strong> — one-tap emergency call to police with your precise GPS location.",
          "<strong>Anti-Robbery Mode</strong> — automatic alert if the driver deviates from the expected route.",
          "<strong>Black Box Recording</strong> — automatic trip recording for safety and dispute resolution.",
          "<strong>Account Fortress</strong> — multi-layer account security with full encryption.",
          "<strong>Biometric Withdrawal</strong> — fingerprint required for any wallet withdrawal.",
          "<strong>Ghost Driver Protection</strong> — prevents unauthorized access to driver accounts.",
          "<strong>SIM Protection</strong> — instant alert if the SIM card is swapped.",
        ],
      },
      {
        type: "p",
        text: "Every one of these features is live from day one. You can <a href=\"/safety\">see all 12 safety features here</a> or dive into the <a href=\"/features\">full 62-feature catalog</a>.",
      },
      {
        type: "h2",
        text: "NEXRYDE vs. inDrive, Bolt, Uber & Rida — The Honest Comparison",
      },
      {
        type: "image",
        src: "/blog/nexryde-launch/vs-competitors.jpg",
        alt: "NEXRYDE compared to Bolt, Uber, inDrive and Rida in Nigeria — 0% commission driver-first ride-hailing app beats all competitors",
        caption:
          "Nigerian drivers have a real alternative for the first time. NEXRYDE is the only platform built with drivers at the centre.",
      },
      {
        type: "p",
        text: "We're not going to dance around it. Here's why NEXRYDE beats every other ride-hailing option currently operating in Nigeria — Bolt, Uber, inDrive, Rida, and anything else:",
      },
      {
        type: "h3",
        text: "1. Commission: NEXRYDE 0% vs. Competitors 15–25%",
      },
      {
        type: "p",
        text: "Bolt and Uber charge 15–25% per ride. inDrive positions itself as lower-commission but still takes a cut. Rida varies. NEXRYDE charges <strong>0% per trip — forever</strong>. Drivers pay a flat monthly subscription instead, and that's only after their 20 free trips.",
      },
      {
        type: "h3",
        text: "2. Onboarding: NEXRYDE's 20 Free Trips vs. Nothing",
      },
      {
        type: "p",
        text: "None of the major platforms offer a meaningful free trial. NEXRYDE lets new drivers complete 20 trips, 100% commission-free, before a single naira is ever charged. New drivers make real money from day one without any financial risk.",
      },
      {
        type: "h3",
        text: "3. Safety: 12 Features vs. Typically 2–3",
      },
      {
        type: "p",
        text: "Most ride-hailing apps in Nigeria give you an SOS button and live tracking. NEXRYDE has 12 dedicated safety features plus 5 security layers — biometric trip lock, silent danger mode, panic shake, police connect, black box recording, and more. No other app in the Nigerian market comes close.",
      },
      {
        type: "h3",
        text: "4. Driver Protection: Black Shield vs. 'Good Luck'",
      },
      {
        type: "p",
        text: "On Bolt, Uber, and inDrive, a single false accusation can deactivate a driver's account with no proper appeal. NEXRYDE's Black Shield uses AI-powered Incident Reconstruction on trip data and provides legal backing — so drivers are protected from false accusations.",
      },
      {
        type: "h3",
        text: "5. Wallet & Earnings: A Real Bank vs. Delayed Payouts",
      },
      {
        type: "p",
        text: "NEXRYDE's wallet isn't just a payout queue. It's a full in-app bank — send money to other users, pay bills, buy airtime, earn interest on balance, and store savings. No other Nigerian ride-hailing app offers this.",
      },
      {
        type: "h3",
        text: "6. Built in Nigeria, for Nigeria",
      },
      {
        type: "p",
        text: "Bolt, Uber, and inDrive send commission profits abroad. NEXRYDE keeps the money circulating in Nigeria — in drivers' pockets, in local businesses, in the economy. When you ride or drive with NEXRYDE, you're backing Nigerian-owned technology.",
      },
      {
        type: "h2",
        text: "For Riders — Why NEXRYDE Is a Better Way to Move",
      },
      {
        type: "p",
        text: "Riders aren't left out. NEXRYDE delivers a rider experience that's more affordable, safer, and more respectful than anything else available:",
      },
      {
        type: "ul",
        items: [
          "Set Your Fare — tell drivers what you'll pay and let them accept or counter. You're in control.",
          "Anti-Surge Protection — no triple pricing during rush hour, rain, or events.",
          "Voice Booking — hands-free ride requests using Nigeria's first AI-powered voice assistant.",
          "Economy, Comfort, XL, or Premium vehicle types — your choice, your budget.",
          "Pay however you want — cash, bank transfer, or NEXRYDE wallet.",
          "Scheduled Rides — book up to 48 hours in advance.",
          "Preferred Driver — mark the drivers you trust and request them again.",
          "Book for Others — order rides for your mum, your kids, or a loved one with full live tracking.",
        ],
      },
      {
        type: "h2",
        text: "Available Nationwide — All 36 States + FCT",
      },
      {
        type: "p",
        text: "NEXRYDE is live across all 36 states and the Federal Capital Territory from day one. From Lagos Island to Kano, Enugu to Sokoto, Port Harcourt to Maiduguri — one app, the whole nation. No ride-hailing app in Nigeria has ever launched with true nationwide coverage on day one.",
      },
      {
        type: "h2",
        text: "How to Get Started — Riders & Drivers",
      },
      {
        type: "p",
        text: "Getting started takes less than 60 seconds:",
      },
      {
        type: "ol",
        items: [
          "<strong>Download NEXRYDE</strong> on the Google Play Store (iOS coming soon). The easiest link: <a href=\"/app\">nexryde.com/app</a> — it auto-routes to the store.",
          "<strong>Sign up</strong> with your email and phone number.",
          "<strong>For drivers</strong>: submit your driver's license, vehicle documents, and a quick background check. Verification usually takes 24–48 hours.",
          "<strong>For riders</strong>: you're done — book your first ride instantly.",
          "<strong>Drivers</strong>: complete your 20 free trips, keep every naira, and build your NEXRYDE Score from day one.",
        ],
      },
      {
        type: "cta",
        heading: "Ready to Ride or Drive with NEXRYDE?",
        text: "NEXRYDE is live on Google Play. Download the app or explore the full feature list.",
        primary: { label: "Download on Play Store", href: "PLAY_STORE" },
        secondary: { label: "Explore All 62 Features", href: "/features" },
      },
      {
        type: "h2",
        text: "The Bottom Line — May 1st Was Just the Beginning",
      },
      {
        type: "p",
        text: "The launch of NEXRYDE on May 1st, 2026 isn't just the debut of another ride-hailing app. It's the beginning of a correction — a platform where Nigerian drivers keep what they earn, where riders get fair prices and real safety, and where the profits stay in Nigeria.",
      },
      {
        type: "p",
        text: "This is driver-first ride-hailing. Built in Nigeria. Built for you.",
      },
      {
        type: "p",
        text: "<strong>Welcome to NEXRYDE.</strong>",
      },
      {
        type: "faq",
        items: [
          {
            q: "When did NEXRYDE officially launch in Nigeria?",
            a: "NEXRYDE officially launched on May 1st, 2026 and is live on the Google Play Store with nationwide coverage across all 36 Nigerian states and the FCT.",
          },
          {
            q: "How much commission does NEXRYDE take from drivers?",
            a: "Zero. NEXRYDE charges 0% per-trip commission. Drivers keep 100% of every fare. After the 20-free-trip onboarding period, drivers pay a simple flat monthly subscription — no per-trip cuts, ever.",
          },
          {
            q: "What are the 20 Free Trips for new drivers?",
            a: "Every verified new NEXRYDE driver gets their first 20 trips completely commission-free. You keep every naira. If you don't complete 20 trips in the initial period, you automatically get a 7-day extension. Drivers only start paying the platform after completing the free trial.",
          },
          {
            q: "Is NEXRYDE better than Bolt, Uber, inDrive, or Rida?",
            a: "For drivers, yes — NEXRYDE has 0% commission vs. 15–25% on Bolt/Uber, 20 free trips for new drivers, Salary Mode, Anti-Surge Protection, Earnings Vault, and Black Shield legal protection. For riders, NEXRYDE offers Set-Your-Fare, Anti-Surge, Voice Booking, and 12 safety features — more than any competitor.",
          },
          {
            q: "Is NEXRYDE available in Lagos, Abuja, Port Harcourt, Kano?",
            a: "Yes. NEXRYDE is live in every city across all 36 Nigerian states and the FCT from day one — including Lagos, Abuja, Port Harcourt, Kano, Ibadan, Benin City, Enugu, Kaduna, Onitsha, Warri, Owerri, Abeokuta, and hundreds more.",
          },
          {
            q: "How do I download NEXRYDE?",
            a: "Open the Google Play Store and search 'NEXRYDE', or go to nexryde.com/app to be auto-redirected to the store. iOS App Store version is coming soon.",
          },
        ],
      },
    ],
  },
];

export function getPostBySlug(slug) {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function getAllPosts() {
  return [...BLOG_POSTS].sort(
    (a, b) => new Date(b.publishedAt) - new Date(a.publishedAt)
  );
}
