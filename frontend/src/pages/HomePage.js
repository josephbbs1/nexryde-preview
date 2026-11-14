import { useEffect, useRef, useState } from "react";
import "./HomePage.css";

const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.nexryde.app";
const APPLE_STORE_URL = "https://apps.apple.com/app/id6766440778";
const WHATSAPP_URL = "https://wa.me/2348089297811";
const ICON_URL = "https://customer-assets.emergentagent.com/job_nexryde-preview/artifacts/bsbdyixh_nexryde%20icon.jpeg";
const HERO_IMAGE_URL = "https://images.unsplash.com/photo-1618298363483-e31a31f1a1e2?crop=entropy&cs=srgb&fm=jpg&w=1000&q=80";
const PLANS = { monthly: 18000, weekly: (5000 * 52) / 12 };

function naira(n) {
  return "\u20A6" + Math.round(n).toLocaleString("en-NG");
}

const ArrowIcon = () => <path d="M5 12h14m-5-5l5 5-5 5" />;
const CheckIcon = () => <path d="M5 12.5l4.5 4.5L19 7.5" />;
const WhatsAppIcon = () => <path d="M21 11.5a8.5 8.5 0 01-12.6 7.4L3 20.5l1.7-5.2A8.5 8.5 0 1121 11.5z" />;

const riderFeatures = [
  { icon: <><path d="M3 12V4h8l10 10-8 8L3 12z" /><circle cx="7.5" cy="8.5" r="1.3" /></>, title: "Launch discount on every trip", desc: "25% to 50% off every ride for a full year, on top of fair pricing over long distances." },
  { icon: <path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0112 7.3 4.3 4.3 0 0119.5 10c0 5.4-7.5 10-7.5 10z" />, title: "Ride again with drivers you trust", desc: "Save the drivers you like. When one is online, tap Ride with them and book in one step." },
  { icon: <><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 018 0v3" /></>, title: "Pickup code on every ride", desc: "Give your driver your 4-digit code before the trip starts, so you know you are in the right car." },
  { icon: <><path d="M12 3l9.5 17h-19L12 3z" /><path d="M12 10v4M12 17.2v.1" /></>, title: "SOS with direct police contact", desc: "Emergency help is one tap away during every trip, with direct contact to the police." },
  { icon: <><circle cx="18" cy="5.5" r="2.5" /><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="18.5" r="2.5" /><path d="M8.2 10.8l7.6-4.1M8.2 13.2l7.6 4.1" /></>, title: "Share your trip live", desc: "Send your live trip to family or friends so they can follow your ride until you arrive." },
  { icon: <><path d="M3 7h15a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7zm0 0l2-3h11" /><circle cx="16" cy="13.5" r="1.3" /></>, title: "Pay your driver directly", desc: "Cash or bank transfer at the end of the trip. No card or wallet needed." },
  { icon: <><circle cx="12" cy="12" r="9" /><path d="M10 9v6M14 9v6" /></>, title: "Quick stop on the way", desc: "Need to buy something? Your driver pauses the trip and you see the waiting meter live on your phone." },
  { icon: <path d="M4 11l8-7 8 7v9a1 1 0 01-1 1h-4v-6h-6v6H5a1 1 0 01-1-1v-9z" />, title: "Home and Work saved", desc: "Save the places you go most and book them with one tap." },
];

const riderSteps = [
  { title: "Download Nexryde", desc: "Free on Google Play and the App Store. Sign up with your phone number." },
  { title: "Say where you are going", desc: "Pick your destination, or tap Home, Work or a driver you trust." },
  { title: "Meet your driver", desc: "Share your pickup code, ride, then pay your driver directly." },
];

const driveFacts = [
  { k: "0%", v: <>Commission on every trip you drive. <b>The whole fare is yours.</b></> },
  { k: naira(5000), v: <>A week, or <b>{naira(18000)} a month</b>. Pick the plan that suits you. Fifty trips or five hundred, your price stays the same.</> },
  { k: "30 trips", v: <>Subscription-free to start. <b>Free until you complete 30 trips</b>, so you see the app work before you pay.</> },
];

const driveGroups = [
  {
    title: "Keep more of every trip",
    items: [
      { icon: <><path d="M3 7h15a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7zm0 0l2-3h11" /><circle cx="16" cy="13.5" r="1.3" /></>, title: "Paid directly by the rider", desc: "Cash or transfer, straight to you. Nexryde never holds your fare." },
      { icon: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>, title: "Traffic and pickup waiting are paid", desc: "Time counts towards every fare, and waiting at pickup is charged after a short grace period." },
    ],
  },
  {
    title: "Work your way",
    items: [
      { icon: <><path d="M12 21s-7-6.2-7-11.5A7 7 0 0119 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>, title: "Choose your work zone", desc: "Get requests only in the area you want to work. Change it any time." },
      { icon: <path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0112 7.3 4.3 4.3 0 0119.5 10c0 5.4-7.5 10-7.5 10z" />, title: "Build regular passengers", desc: "Riders can save you as a driver they trust and book you again, so good service brings repeat trips." },
    ],
  },
  {
    title: "Drive protected",
    items: [
      { icon: <><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 018 0v3" /></>, title: "Pickup code and SOS", desc: "Carry the right person every time, with police contact one tap away." },
      { icon: <><path d="M12 3l8 3v6c0 4.8-3.4 8.2-8 9-4.6-.8-8-4.2-8-9V6l8-3z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></>, title: "Nexryde Shield", desc: "Report an unpaid fare, a rude passenger or an unfair complaint, and our team reviews it." },
    ],
  },
];

const driveSteps = [
  { title: "Download Nexryde", desc: "Free on Google Play and the App Store." },
  { title: "Register and get verified", desc: "Add your licence, vehicle papers and NIN. You only do this once." },
  { title: "Go online and start earning", desc: "Your first 30 trips are subscription-free. Drive, count your money, then decide." },
];

const needsList = [
  "Valid Nigerian driver\u2019s licence",
  "Vehicle papers: licence, roadworthiness and insurance",
  "National Identification Number (NIN)",
  "An Android phone or iPhone",
];

const towns = ["Ikeja", "Victoria Island", "Ikoyi", "Lekki", "Ajah", "Yaba", "Surulere", "Gbagada", "Maryland", "Magodo", "Ogba", "Ikorodu", "Oshodi", "Festac", "Apapa", "Ikotun", "Agege", "Ojo", "Epe", "Badagry"];

const riderFaqs = [
  { q: "Is there a discount for riders?", a: <>Yes. Our launch discount gives riders <b>25% to 50% off every trip for a full year</b>.</>, open: true },
  { q: "How do I pay for my ride?", a: <>You pay your driver directly at the end of the trip, <b>in cash or by bank transfer</b>. You do not need a card or a wallet in the app.</> },
  { q: "How do I know I am in the right car?", a: <>Every ride has a <b>4-digit pickup code</b>. Give it to your driver before the trip starts. Check the car and the driver&rsquo;s name in the app too.</> },
  { q: "Can I ride with the same driver again?", a: <>Yes. Save a driver you like and they appear under Drivers you trust. When they are online, tap <b>Ride with</b> their name.</> },
  { q: "What if something goes wrong on a trip?", a: <>Tap SOS for emergency help with <b>direct police contact</b>, and share your live trip with family or friends so they can follow you.</> },
  { q: "Can I make a quick stop on the way?", a: "Yes. Your driver pauses the trip and a waiting meter starts. You see the same meter on your phone, and the waiting time is added to the fare." },
];

const driverFaqs = [
  { q: "How much does Nexryde cost?", a: <><b>{naira(5000)} a week or {naira(18000)} a month.</b> You choose the plan that suits you, and the monthly plan works out cheaper. There is no commission on any trip. Your first 30 trips are subscription-free, so you drive and earn before you pay anything.</>, open: true },
  { q: "How do I get paid?", a: "The rider pays you directly at the end of every trip, in cash or by bank transfer. Nexryde never holds your money, so there is nothing to withdraw and nothing to wait for." },
  { q: "Can I still drive on other apps?", a: "Yes. Nexryde does not lock you in. You can keep other apps while you build up your passengers on Nexryde." },
  { q: "What if a rider refuses to pay?", a: "Report it in the app through Nexryde Shield. Our team reviews every report and acts on the rider's account." },
  { q: "How do I pay the subscription?", a: "Inside the app, by card or bank transfer, weekly or monthly. You only start paying after your first 30 trips are used." },
];

const rateOptions = [0.10, 0.20, 0.25, 0.30];

function StoreButtons({ isIOS, testPrefix }) {
  const google = (
    <a key="google" className={isIOS ? "btn ghost" : "btn primary"} href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" data-testid={`${testPrefix}-google-btn`}>
      <svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0l-5-5m5 5l5-5M4 19h16" /></svg>
      <span><small>Get it on</small>Google Play</span>
    </a>
  );
  const apple = (
    <a key="apple" className={isIOS ? "btn primary" : "btn ghost"} href={APPLE_STORE_URL} target="_blank" rel="noopener noreferrer" data-testid={`${testPrefix}-apple-btn`}>
      <svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0l-5-5m5 5l5-5M4 19h16" /></svg>
      <span><small>Download on the</small>App Store</span>
    </a>
  );
  return isIOS ? <>{apple}{google}</> : <>{google}{apple}</>;
}

export default function HomePage() {
  const [isIOS, setIsIOS] = useState(false);
  const [gross, setGross] = useState(400000);
  const [rate, setRate] = useState(0.25);
  const [plan, setPlan] = useState("monthly");
  const [showMobileBar, setShowMobileBar] = useState(false);
  const heroStoresRef = useRef(null);
  const finalStoresRef = useRef(null);
  const footerRef = useRef(null);

  useEffect(() => {
    const ua = navigator.userAgent || "";
    const iOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    setIsIOS(iOS);
  }, []);

  useEffect(() => {
    const targets = [heroStoresRef.current, finalStoresRef.current, footerRef.current].filter(Boolean);
    if (!targets.length || !("IntersectionObserver" in window)) return;
    const seen = new Map();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => seen.set(e.target, e.isIntersecting));
      const anyVisible = targets.some((t) => seen.get(t));
      const heroAbove = heroStoresRef.current ? heroStoresRef.current.getBoundingClientRect().bottom < 0 : false;
      setShowMobileBar(!anyVisible && heroAbove);
    });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  // Direct ad links land on https://nexrydeapp.com/#ride or /#drive. The browser's
  // native anchor-jump can miss because the target <section> isn't painted yet on first
  // load in this client-rendered app, so we scroll to it ourselves once the DOM has
  // committed, offset for the sticky header. A second, bounded correction runs once all
  // page fonts have finished loading (document.fonts.ready), since a late web-font swap
  // can reflow text and shift section positions — this is not a timer or a polling loop,
  // it is a one-time promise the browser resolves itself. This also covers in-page
  // navigation between hashes and the browser Back/Forward buttons; it never touches the
  // query string.
  useEffect(() => {
    let cancelled = false;
    function scrollToHash(hash) {
      if (cancelled) return;
      const id = (hash || "").replace(/^#/, "");
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      const header = document.querySelector(".nx-home .top");
      const headerHeight = header ? header.getBoundingClientRect().height : 0;
      const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 12;
      window.scrollTo({ top: Math.max(top, 0), behavior: "auto" });
    }
    function run() { scrollToHash(window.location.hash); }
    const raf = requestAnimationFrame(run);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(run);
    window.addEventListener("hashchange", run);
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("hashchange", run);
    };
  }, []);

  const keepOld = gross * (1 - rate);
  const keepNew = gross - PLANS[plan];
  const gain = keepNew - keepOld;
  const grossPct = ((gross - 100000) / (1000000 - 100000)) * 100;
  const oldBarPct = Math.max(0, (keepOld / gross) * 100);
  const newBarPct = Math.max(0, (keepNew / gross) * 100);

  return (
    <div className="nx-home" data-testid="home-page">
      <div className="promo" data-testid="home-promo-bar">
        <div className="wrap promo-in">
          <span className="promo-tag">Launch offer</span>
          <span>Riders get <b>25% to 50% off every trip</b> for a full year. Drivers pay <b>0% commission</b>.</span>
          <a href="#download">Get the app</a>
        </div>
      </div>
      <header className="top">
        <div className="wrap">
          <a href="#top" aria-label="Nexryde home" className="brand" data-testid="home-header-logo">
            <img src={ICON_URL} alt="" width="36" height="36" />
            <span className="wordmark">NEX<em>RYDE</em></span>
          </a>
          <nav className="nav" aria-label="Sections">
            <a href="#ride" data-testid="home-nav-ride">Ride</a>
            <a href="#drive" data-testid="home-nav-drive">Drive</a>
            <a href="#areas" data-testid="home-nav-areas">Where we are</a>
            <a href="#faq" data-testid="home-nav-faq">Questions</a>
          </nav>
          <a className="btn primary" href="#download" data-testid="home-header-download-btn">Get the app</a>
        </div>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero" data-testid="home-hero-section">
          <div className="wrap">
            <div>
              <p className="eyebrow">One app for riders and drivers</p>
              <h1>Your ride.<em>Your money.</em></h1>
              <p className="lede">Book a ride with drivers you trust and pay them directly. Or drive with Nexryde and <b>keep 100% of every fare</b>, with 0% commission.</p>
              <div className="stores" ref={heroStoresRef}>
                <StoreButtons isIOS={isIOS} testPrefix="home-hero" />
              </div>
              <p className="free">Free to download on Android and iPhone.</p>
              <div className="deal" aria-label="Launch offer" data-testid="home-hero-deal-card">
                <div>
                  <p className="deal-k">Riders &middot; launch discount</p>
                  <p className="deal-v">Up to 50% off</p>
                  <p className="deal-s">25% to 50% off every trip for a full year</p>
                </div>
                <div>
                  <p className="deal-k">Drivers</p>
                  <p className="deal-v">0% commission</p>
                  <p className="deal-s">Keep 100% of every fare. First 30 trips subscription-free</p>
                </div>
              </div>
              <div className="paths">
                <a className="path" href="#ride" data-testid="home-path-ride">
                  <span className="path-k">I want to ride <svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><ArrowIcon /></svg></span>
                  <span className="path-v">Up to 50% off every trip for a year, plus a pickup code and police contact</span>
                </a>
                <a className="path" href="#drive" data-testid="home-path-drive">
                  <span className="path-k">I want to drive <svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><ArrowIcon /></svg></span>
                  <span className="path-v">0% commission and your first 30 trips subscription-free</span>
                </a>
              </div>
            </div>
            <figure className="hero-media">
              <img src={HERO_IMAGE_URL} alt="A rider smiling inside a Nexryde car" width="1080" height="945" fetchPriority="high" data-testid="home-hero-image" />
              <div className="chip chip-keep" data-testid="home-chip-keep"><span>Nexryde commission<b className="num">{naira(0)}</b></span></div>
              <div className="chip chip-code" data-testid="home-chip-code"><span>Your pickup code<span className="digits num" aria-label="4 8 1 7"><span>4</span><span>8</span><span>1</span><span>7</span></span></span></div>
            </figure>
          </div>
        </section>

        <div className="wrap"><div className="lane" /></div>

        {/* RIDE */}
        <section className="sec" id="ride" data-testid="home-ride-section">
          <div className="wrap">
            <div className="sec-head">
              <p className="eyebrow">For riders</p>
              <h2>Ride with drivers <em>you trust.</em></h2>
              <p>Our launch discount gives you 25% to 50% off every trip for a full year. You pay your driver directly at the end of the ride, in cash or by transfer.</p>
            </div>
            <div className="ride-grid">
              <ul className="feats">
                {riderFeatures.map((f, i) => (
                  <li key={f.title} data-testid={`home-ride-feature-${i}`}>
                    <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">{f.icon}</svg>
                    <div><h3>{f.title}</h3><p>{f.desc}</p></div>
                  </li>
                ))}
              </ul>
              <div className="mock" aria-label="Examples of the rider app">
                <div className="card" data-testid="home-fav-driver-card">
                  <p className="card-lbl">Drivers you trust</p>
                  <div className="fav">
                    <span className="ava" aria-hidden="true">E</span>
                    <div>
                      <p className="fav-name">Emeka <span className="star" aria-label="rated">&#9733;</span> <span className="num">5.0</span></p>
                      <p className="fav-meta"><span>Toyota Corolla</span><span className="online">Online now</span></p>
                    </div>
                  </div>
                  <p className="fav-btn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-8-5-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 10c0 6-8 11-8 11z" /></svg>Ride with Emeka</p>
                </div>
                <div className="card" data-testid="home-pickup-code-card">
                  <p className="card-lbl">Your pickup code</p>
                  <div className="code-row num" aria-label="4 8 1 7"><span>4</span><span>8</span><span>1</span><span>7</span></div>
                  <p className="card-note">Share this with your driver before you get in.</p>
                </div>
              </div>
            </div>

            <ol className="steps3" aria-label="How to book a ride">
              {riderSteps.map((s, i) => (
                <li key={s.title} data-testid={`home-ride-step-${i}`}><div><h3>{s.title}</h3><p>{s.desc}</p></div></li>
              ))}
            </ol>

            <div className="sec-cta">
              <div className="stores">
                <StoreButtons isIOS={isIOS} testPrefix="home-ride-cta" />
              </div>
            </div>
          </div>
        </section>

        <div className="wrap"><div className="lane" /></div>

        {/* DRIVE */}
        <section className="sec drive" id="drive" data-testid="home-drive-section">
          <div className="wrap">
            <div className="sec-head">
              <p className="eyebrow">For drivers</p>
              <h2>Drive and keep <em>100% of every fare.</em></h2>
              <p>Nexryde takes no commission. Your rider pays you directly, and you pay a small weekly or monthly subscription instead.</p>
            </div>

            <div className="offer">
              <div className="receipt" aria-label="A real Nexryde trip receipt" data-testid="home-receipt-card">
                <div className="r-top"><span className="r-tag">Real trip &middot; 8 Oct 2026</span><span className="r-done">Completed</span></div>
                <p className="r-route">Eti-Osa <i>&rarr;</i> Sangotedo</p>
                <p className="r-meta">9.5 km &middot; 14 min &middot; Paid by rider in cash</p>
                <div className="r-lines">
                  <div className="r-line"><span>Trip fare</span><b className="num">{naira(6750)}</b></div>
                  <div className="r-line zero"><span>Nexryde commission</span><b className="num">{naira(0)}</b></div>
                </div>
                <div className="r-total"><span>Driver keeps</span><b className="num">{naira(6750)}</b></div>
                <p className="r-note">On a 25% commission app the driver would keep <s className="num">{naira(5063)}</s> from the same trip.</p>
              </div>
              <ul className="facts">
                {driveFacts.map((f, i) => (
                  <li key={i} data-testid={`home-drive-fact-${i}`}><span className="k num">{f.k}</span><span className="v">{f.v}</span></li>
                ))}
              </ul>
            </div>

            <div className="calc" id="calculator" data-testid="home-calculator-section">
              <div className="calc-in">
                <h3>See how much more you would keep</h3>
                <p className="calc-sub">Set what you collect in fares in a normal month, pick the commission you pay now, then pick your Nexryde plan.</p>
                <label className="lbl" htmlFor="gross">Your fares in a month</label>
                <p className="gross num"><span data-testid="home-gross-output">{naira(gross)}</span></p>
                <input
                  type="range"
                  id="gross"
                  min={100000}
                  max={1000000}
                  step={10000}
                  value={gross}
                  onChange={(e) => setGross(Number(e.target.value))}
                  style={{ "--p": `${grossPct}%` }}
                  data-testid="home-gross-slider"
                />
                <div className="scale num"><span>{"\u20A6"}100k</span><span>{"\u20A6"}1m</span></div>
                <span className="lbl" id="rateLbl">Commission you pay now</span>
                <div className="chips" role="radiogroup" aria-labelledby="rateLbl">
                  {rateOptions.map((r) => (
                    <label key={r} className={rate === r ? "on" : ""}>
                      <input type="radio" name="rate" checked={rate === r} onChange={() => setRate(r)} data-testid={`home-rate-${Math.round(r * 100)}`} />
                      {Math.round(r * 100)}%
                    </label>
                  ))}
                </div>
                <p className="hint">Not sure? Most ride-hailing apps take between 20% and 30%.</p>
                <span className="lbl" id="planLbl">Your Nexryde plan</span>
                <div className="chips plans" role="radiogroup" aria-labelledby="planLbl">
                  <label className={plan === "monthly" ? "on" : ""}>
                    <input type="radio" name="plan" checked={plan === "monthly"} onChange={() => setPlan("monthly")} data-testid="home-plan-monthly" />
                    {naira(18000)} a month
                  </label>
                  <label className={plan === "weekly" ? "on" : ""}>
                    <input type="radio" name="plan" checked={plan === "weekly"} onChange={() => setPlan("weekly")} data-testid="home-plan-weekly" />
                    {naira(5000)} a week
                  </label>
                </div>
              </div>
              <div className="calc-out" aria-live="polite">
                <div className="bars">
                  <div>
                    <div className="bar-head"><span>You keep on a commission app</span><b className="num" data-testid="home-old-output">{naira(keepOld)}</b></div>
                    <div className="bar"><i style={{ width: `${oldBarPct}%` }} /></div>
                  </div>
                  <div>
                    <div className="bar-head win"><span>You keep on Nexryde</span><b className="num" data-testid="home-new-output">{naira(keepNew)}</b></div>
                    <div className="bar win"><i style={{ width: `${newBarPct}%` }} /></div>
                  </div>
                </div>
                <div className="gain" data-testid="home-gain-output">
                  {gain > 0 ? (
                    <>
                      <p className="gain-m"><b className="num">{naira(gain)}</b> more every month</p>
                      <p className="gain-y">That is <b className="num">{naira(gain * 12)}</b> extra in a year, for the same work.</p>
                    </>
                  ) : (
                    <>
                      <p className="gain-m">Nexryde pays off above <b className="num">{naira(PLANS[plan] / rate)}</b> a month</p>
                      <p className="gain-y">At {Math.round(rate * 100)}% commission, your Nexryde plan costs less once you collect more than that. Every extra trip after it is yours in full.</p>
                    </>
                  )}
                </div>
              </div>
            </div>
            <p className="foot">The Nexryde figure is your monthly fares minus your plan: {naira(18000)} a month, or {naira(5000)} a week (about {naira(PLANS.weekly)} a month). Fuel and car costs are the same on any app, so both sides leave them out.</p>

            <div className="pause" data-testid="home-pause-trip-section">
              <div>
                <p className="eyebrow">Pause trip</p>
                <h3 style={{ marginTop: 12 }}>Get paid while you wait.</h3>
                <p>Rider needs a quick stop? Pause the trip and a waiting meter starts. After a short grace period, every minute counts towards the fare.</p>
                <ul>
                  <li><svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><CheckIcon /></svg>The rider sees the same meter on their phone, so there is no argument at the end.</li>
                  <li><svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><CheckIcon /></svg>Tap Resume trip when you are back on the road.</li>
                  <li><svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><CheckIcon /></svg>Emergency stays one tap away the whole time.</li>
                </ul>
              </div>
              <div className="meter" aria-label="Example of the paused trip meter in the driver app">
                <div className="meter-top"><span>Waiting, trip paused</span><b className="num">3:35</b></div>
                <p className="meter-amt num">{naira(100)} so far &middot; 2 min</p>
                <p className="meter-note">The rider sees this meter too. It is added to the fare.</p>
                <div className="meter-btns"><span className="res">&#9654; Resume trip</span><span className="sos">&#9888; Emergency</span></div>
              </div>
            </div>

            <div className="groups">
              {driveGroups.map((group, gi) => (
                <article className="group" key={group.title} data-testid={`home-drive-group-${gi}`}>
                  <h3>{group.title}</h3>
                  <ul>
                    {group.items.map((item, ii) => (
                      <li key={item.title} data-testid={`home-drive-group-item-${gi}-${ii}`}>
                        <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">{item.icon}</svg>
                        <div><h4>{item.title}</h4><p>{item.desc}</p></div>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div className="join">
              <ol className="steps3" aria-label="How to start driving">
                {driveSteps.map((s, i) => (
                  <li key={s.title} data-testid={`home-drive-step-${i}`}><div><h3>{s.title}</h3><p>{s.desc}</p></div></li>
                ))}
              </ol>
              <aside className="needs" data-testid="home-needs-list">
                <span className="lbl">What you need</span>
                <ul>
                  {needsList.map((n) => (
                    <li key={n}><svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><CheckIcon /></svg>{n}</li>
                  ))}
                </ul>
                <div className="small">
                  <a className="wa" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" data-testid="home-whatsapp-link">
                    <svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><WhatsAppIcon /></svg>
                    Questions? Chat with our onboarding team
                  </a>
                  <p className="wa-num">WhatsApp <span className="num">+234 808 929 7811</span></p>
                </div>
              </aside>
            </div>

            <div className="sec-cta">
              <div className="stores">
                <StoreButtons isIOS={isIOS} testPrefix="home-drive-cta" />
              </div>
              <p>Start your 30 subscription-free trips.</p>
            </div>
          </div>
        </section>

        <div className="wrap"><div className="lane" /></div>

        {/* AREAS */}
        <section className="sec" id="areas" data-testid="home-areas-section">
          <div className="wrap">
            <div className="sec-head">
              <p className="eyebrow">Where we are</p>
              <h2>Riding and driving <em>across Lagos.</em></h2>
              <p>Nexryde works all over Lagos, on the Island and the Mainland. Book a ride wherever you are, and drive wherever you want to work.</p>
            </div>
            <div className="cover">
              <ul className="towns" aria-label="Some of the areas Nexryde covers">
                {towns.map((t) => <li key={t}>{t}</li>)}
                <li className="more">and everywhere in between</li>
              </ul>
              <div className="cover-notes">
                <p><b>Riders:</b> set your pickup and destination anywhere in Lagos.</p>
                <p><b>Drivers:</b> use work zones to choose the part of Lagos where you get requests, and change it any time.</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="sec" id="faq" style={{ paddingTop: 0 }} data-testid="home-faq-section">
          <div className="wrap">
            <div className="sec-head">
              <p className="eyebrow">Questions</p>
              <h2>What people ask before they join.</h2>
            </div>
            <div className="faqs">
              <div>
                <h3>Riders</h3>
                {riderFaqs.map((f, i) => (
                  <details key={f.q} open={f.open} data-testid={`home-rider-faq-${i}`}>
                    <summary data-testid={`home-rider-faq-question-${i}`}>{f.q}</summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
              <div>
                <h3>Drivers</h3>
                {driverFaqs.map((f, i) => (
                  <details key={f.q} open={f.open} data-testid={`home-driver-faq-${i}`}>
                    <summary data-testid={`home-driver-faq-question-${i}`}>{f.q}</summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section id="download" data-testid="home-download-section">
          <div className="wrap">
            <div className="final">
              <p className="eyebrow">Get Nexryde</p>
              <h2 style={{ marginTop: 16 }}>Your ride. <em>Your money.</em></h2>
              <p>Free on Android and iPhone. One app, whether you are riding or driving.</p>
              <div className="stores" ref={finalStoresRef}>
                <StoreButtons isIOS={isIOS} testPrefix="home-final" />
              </div>
              <div className="duo">
                <div><b>Riding?</b><span>Up to 50% off every trip for a year, plus a pickup code, police contact and drivers you trust.</span></div>
                <div><b>Driving?</b><span>0% commission, so you keep 100% of every fare. Your first 30 trips are subscription-free.</span></div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer data-testid="home-footer" ref={footerRef}>
        <div className="wrap">
          <a href="#top" aria-label="Nexryde home" className="brand" data-testid="home-footer-logo">
            <img src={ICON_URL} alt="" width="30" height="30" />
            <span className="wordmark">NEX<em>RYDE</em></span>
          </a>
          <nav aria-label="Footer">
            <a href="#ride" data-testid="home-footer-ride">Ride</a>
            <a href="#drive" data-testid="home-footer-drive">Drive</a>
            <a href="#areas" data-testid="home-footer-areas">Where we are</a>
            <a href="#faq" data-testid="home-footer-faq">Questions</a>
          </nav>
          <p>Nexryde is a product of Admoblord Group Limited, RC 8510116. Lagos, Nigeria.</p>
        </div>
      </footer>

      {showMobileBar && (
        <div className="mbar" data-testid="home-mobile-sticky-bar">
          <div><strong>Up to 50% off rides</strong><span>0% commission for drivers</span></div>
          <a
            className="btn"
            href={isIOS ? APPLE_STORE_URL : PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="home-mobile-sticky-download-btn"
          >
            Download
          </a>
        </div>
      )}
    </div>
  );
}
