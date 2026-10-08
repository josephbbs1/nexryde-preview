import { useEffect, useRef, useState } from "react";
import "./DriverOnboardingPage.css";

const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.nexryde.app";
const APPLE_STORE_URL = "https://apps.apple.com/app/id6766440778";
const WHATSAPP_URL = "https://wa.me/2348089297811";
const LOGO_URL = "https://customer-assets.emergentagent.com/job_nexryde-preview/artifacts/jmnsa9le_%20NEXRYDE.png";
const SUB_FEE = 18000;

function naira(n) {
  return "\u20A6" + Math.round(n).toLocaleString("en-NG");
}

const DownloadIcon = () => (
  <svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0l-5-5m5 5l5-5M4 19h16" /></svg>
);
const CheckIcon = () => (
  <svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);
const PinIcon = () => (
  <svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0119 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
);
const WhatsAppIcon = () => (
  <svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 01-12.6 7.4L3 20.5l1.7-5.2A8.5 8.5 0 1121 11.5z" /></svg>
);

const featureGroups = [
  {
    title: "Keep more of every trip",
    items: [
      { icon: <><path d="M3 7h15a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7zm0 0l2-3h11" /><circle cx="16" cy="13.5" r="1.3" /></>, title: "Paid directly by the rider", desc: "Cash or transfer, straight to you. Nexryde never holds your fare." },
      { icon: <><circle cx="12" cy="12" r="9" /><path d="M10 9v6M14 9v6" /></>, title: "Pause the trip", desc: "Rider stops to buy something? Tap pause. After a short grace period, every minute you wait is added to the fare.", isNew: true },
      { icon: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>, title: "Traffic and pickup waiting are paid", desc: "Time counts towards every fare, and waiting at pickup is charged after a short grace period." },
      { icon: <><path d="M3 12V4h8l10 10-8 8L3 12z" /><circle cx="7.5" cy="8.5" r="1.3" /></>, title: "One flat price", desc: "Fifty trips or five hundred, you pay the same \u20A618,000. A good month is yours." },
    ],
  },
  {
    title: "Work your way",
    items: [
      { icon: <><path d="M12 21s-7-6.2-7-11.5A7 7 0 0119 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>, title: "Choose your work zone", desc: "Get requests only in the area you want to work. Change it any time." },
      { icon: <path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0112 7.3 4.3 4.3 0 0119.5 10c0 5.4-7.5 10-7.5 10z" />, title: "Favourite drivers", desc: "Riders can save you and request you again, so good service builds you regular passengers.", isNew: true },
      { icon: <path d="M9 4L3 6.5v13.5L9 17.5l6 2.5 6-2.5V4l-6 2.5L9 4zM9 4v13.5M15 6.5V20" />, title: "Strong map and navigation", desc: "Clear pickup point, live route and address search built for Lagos streets and estates." },
    ],
  },
  {
    title: "Drive protected",
    items: [
      { icon: <><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 018 0v3" /></>, title: "Pickup code on every trip", desc: "The rider gives you a 4-digit code before the trip starts, so you always carry the right person." },
      { icon: <><path d="M12 3l9.5 17h-19L12 3z" /><path d="M12 10v4M12 17.2v.1" /></>, title: "SOS and police contact", desc: "Emergency help is one tap away, with direct police contact and live trip sharing." },
      { icon: <><path d="M12 3l8 3v6c0 4.8-3.4 8.2-8 9-4.6-.8-8-4.2-8-9V6l8-3z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></>, title: "Nexryde Shield", desc: "Report an unpaid fare, a rude passenger or an unfair complaint, and our team reviews it.", isNew: true },
    ],
  },
];

const steps = [
  { title: "Download Nexryde", desc: "Free on Google Play and the App Store." },
  { title: "Register and get verified", desc: "Add your licence, vehicle papers and NIN. You only do this once." },
  { title: "Go online and start earning", desc: "Your first 15 trips are free. Drive, count your money, then decide." },
];

const needsList = [
  "Valid Nigerian driver's licence",
  "Vehicle papers: licence, roadworthiness and insurance",
  "National Identification Number (NIN)",
  "An Android phone or iPhone",
];

const routeStops = ["Lekki Phase 1", "Jakande", "Osapa London", "VGC", "Ajah", "Sangotedo", "Ibeju-Lekki"];

const faqs = [
  { q: "How much does Nexryde cost?", a: <><b>{"\u20A6"}18,000 a month, flat.</b> There is no commission on any trip. Your first 15 trips or 14 days are free, so you pay nothing until you have seen the app work for you.</>, open: true },
  { q: "How do I get paid?", a: "The rider pays you directly at the end of every trip, in cash or by bank transfer. Nexryde never holds your money, so there is nothing to withdraw and nothing to wait for." },
  { q: "Can I still drive on other apps?", a: "Yes. Nexryde does not lock you in. You can keep other apps while you build up your passengers on Nexryde." },
  { q: "What if a rider refuses to pay?", a: "Report it in the app through Nexryde Shield. Our team reviews every report and acts on the rider's account." },
  { q: "How do I pay the subscription?", a: "Inside the app, by card or bank transfer. You only start paying after your free trips are used." },
  { q: "I live on the Mainland. Can I register now?", a: "Yes. Download the app and complete your verification today. You will be ready to go online as soon as your area opens." },
];

const rateOptions = [0.10, 0.20, 0.25, 0.30];

function StoreButtons({ isIOS, testPrefix }) {
  const google = (
    <a key="google" className={isIOS ? "btn ghost" : "btn primary"} href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" data-testid={`${testPrefix}-google-btn`}>
      <DownloadIcon />
      <span><small>Get it on</small>Google Play</span>
    </a>
  );
  const apple = (
    <a key="apple" className={isIOS ? "btn primary" : "btn ghost"} href={APPLE_STORE_URL} target="_blank" rel="noopener noreferrer" data-testid={`${testPrefix}-apple-btn`}>
      <DownloadIcon />
      <span><small>Download on the</small>App Store</span>
    </a>
  );
  return isIOS ? <>{apple}{google}</> : <>{google}{apple}</>;
}

export default function DriverOnboardingPage() {
  const [isIOS, setIsIOS] = useState(false);
  const [gross, setGross] = useState(400000);
  const [rate, setRate] = useState(0.25);
  const [showMobileBar, setShowMobileBar] = useState(false);
  const heroCtaRef = useRef(null);
  const finalCtaRef = useRef(null);

  useEffect(() => {
    const ua = navigator.userAgent || "";
    const iOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    setIsIOS(iOS);
  }, []);

  useEffect(() => {
    const targets = [heroCtaRef.current, finalCtaRef.current].filter(Boolean);
    if (!targets.length || !("IntersectionObserver" in window)) return;
    const seen = new Map();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => seen.set(e.target, e.isIntersecting));
      const anyVisible = targets.some((t) => seen.get(t));
      const heroAbove = heroCtaRef.current ? heroCtaRef.current.getBoundingClientRect().bottom < 0 : false;
      setShowMobileBar(!anyVisible && heroAbove);
    });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  const keepOld = gross * (1 - rate);
  const keepNew = gross - SUB_FEE;
  const gain = keepNew - keepOld;
  const grossPct = ((gross - 100000) / (1000000 - 100000)) * 100;
  const oldBarPct = Math.max(0, (keepOld / gross) * 100);
  const newBarPct = Math.max(0, (keepNew / gross) * 100);

  return (
    <div className="drv-onb" data-testid="driver-onboarding-page">
      <header className="top">
        <div className="wrap">
          <a href="#top" aria-label="Nexryde home" data-testid="drv-header-logo">
            <img src={LOGO_URL} alt="Nexryde" width="109" height="30" />
          </a>
          <a className="btn primary" href="#download" data-testid="drv-header-download-btn">Download the app</a>
        </div>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero" data-testid="drv-hero-section">
          <div className="wrap">
            <div>
              <p className="eyebrow">Driver onboarding now open &middot; Lagos</p>
              <h1>Keep 100% <span>of every fare.</span></h1>
              <p className="lede">
                Nexryde takes <strong>no commission</strong>. Your rider pays you directly in cash or by transfer, and you
                pay one flat <strong>{"\u20A6"}18,000 a month</strong> instead. Your first 15 trips are free.
              </p>
              <div className="cta" id="heroCta" ref={heroCtaRef}>
                <StoreButtons isIOS={isIOS} testPrefix="drv-hero" />
              </div>
              <ul className="trust">
                <li data-testid="drv-trust-0"><CheckIcon />Free to download</li>
                <li data-testid="drv-trust-1"><CheckIcon />Zero commission on every trip</li>
                <li data-testid="drv-trust-2"><CheckIcon />Built in Lagos</li>
              </ul>
            </div>

            <div className="receipt-wrap" aria-label="Nexryde trip receipt">
              <div className="receipt" data-testid="drv-receipt-card">
                <div className="r-top"><span className="r-tag">Real trip &middot; 8 Oct 2026</span><span className="r-done">Completed</span></div>
                <p className="r-route">Eti-Osa <i>&rarr;</i> Sangotedo</p>
                <p className="r-meta">9.5 km &middot; 14 min &middot; Paid by rider in cash</p>
                <div className="r-lines">
                  <div className="r-line"><span>Trip fare</span><b className="num">{"\u20A6"}6,750</b></div>
                  <div className="r-line zero"><span>Nexryde commission</span><b className="num">{"\u20A6"}0</b></div>
                </div>
                <div className="r-total"><span>Driver keeps</span><b className="num">{"\u20A6"}6,750</b></div>
                <p className="r-note">On a 25% commission app the driver would keep <s className="num">{"\u20A6"}5,063</s> from the same trip.</p>
                <p className="r-id num">Receipt #3C28B23F</p>
              </div>
            </div>
          </div>
        </section>

        {/* PROOF BAND */}
        <div className="wrap">
          <div className="proof" data-testid="drv-proof-band">
            <div><p className="k num">0%</p><p className="v">Commission on every trip you drive</p></div>
            <div><p className="k num">{"\u20A6"}18,000</p><p className="v">Flat per month, however much you earn</p></div>
            <div><p className="k num">15 trips</p><p className="v">Free before you pay anything</p></div>
          </div>
        </div>

        {/* CALCULATOR */}
        <section className="sec" id="calculator" data-testid="drv-calculator-section">
          <div className="wrap">
            <div className="head">
              <p className="eyebrow">Earnings calculator</p>
              <h2>See how much more you would keep.</h2>
              <p>Move the slider to what you collect in fares in a normal month, then pick the commission you pay now.</p>
            </div>

            <div className="calc">
              <div className="calc-in">
                <label className="lbl" htmlFor="gross">Your fares in a month</label>
                <p className="gross num"><span data-testid="drv-gross-output">{naira(gross)}</span></p>
                <input
                  type="range"
                  id="gross"
                  min={100000}
                  max={1000000}
                  step={10000}
                  value={gross}
                  onChange={(e) => setGross(Number(e.target.value))}
                  style={{ "--p": `${grossPct}%` }}
                  data-testid="drv-gross-slider"
                />
                <div className="scale num"><span>{"\u20A6"}100k</span><span>{"\u20A6"}1m</span></div>

                <div className="rate">
                  <span className="lbl" id="rateLbl">Commission you pay now</span>
                  <div className="chips" role="radiogroup" aria-labelledby="rateLbl">
                    {rateOptions.map((r) => (
                      <label key={r} className={rate === r ? "on" : ""}>
                        <input
                          type="radio"
                          name="rate"
                          checked={rate === r}
                          onChange={() => setRate(r)}
                          data-testid={`drv-rate-${Math.round(r * 100)}`}
                        />
                        {Math.round(r * 100)}%
                      </label>
                    ))}
                  </div>
                  <p className="hint">Not sure? Most ride-hailing apps in Lagos take between 20% and 30%.</p>
                </div>
              </div>

              <div className="calc-out" aria-live="polite">
                <div className="bars">
                  <div>
                    <div className="bar-head"><span>You keep on your current app</span><b className="num" data-testid="drv-old-output">{naira(keepOld)}</b></div>
                    <div className="bar"><i style={{ width: `${oldBarPct}%` }} /></div>
                  </div>
                  <div>
                    <div className="bar-head win"><span>You keep on Nexryde</span><b className="num" data-testid="drv-new-output">{naira(keepNew)}</b></div>
                    <div className="bar win"><i style={{ width: `${newBarPct}%` }} /></div>
                  </div>
                </div>
                <div className="gain" data-testid="drv-gain-output">
                  {gain > 0 ? (
                    <>
                      <p className="gain-m"><b className="num">{naira(gain)}</b> more every month</p>
                      <p className="gain-y">That is <b className="num">{naira(gain * 12)}</b> extra in a year, for the same work.</p>
                    </>
                  ) : (
                    <>
                      <p className="gain-m">Nexryde pays off above <b className="num">{naira(SUB_FEE / rate)}</b> a month</p>
                      <p className="gain-y">At {Math.round(rate * 100)}% commission, the flat subscription costs less once you collect more than that. Every extra trip after it is yours in full.</p>
                    </>
                  )}
                </div>
              </div>
            </div>
            <p className="foot">Nexryde figure is your monthly fares minus the {"\u20A6"}18,000 subscription. Fuel and car costs are the same on any app, so they are left out of both.</p>
          </div>
        </section>

        <div className="wrap"><div className="lane" /></div>

        {/* FEATURES */}
        <section className="sec" id="features" data-testid="drv-features-section">
          <div className="wrap">
            <div className="head">
              <p className="eyebrow">Built for Lagos drivers</p>
              <h2>Everything you need to earn more on every shift.</h2>
            </div>
            <div className="groups">
              {featureGroups.map((group, gi) => (
                <article className="group" key={group.title} data-testid={`drv-feature-group-${gi}`}>
                  <h3>{group.title}</h3>
                  <ul>
                    {group.items.map((item, ii) => (
                      <li key={item.title} className={item.isNew ? "star" : ""} data-testid={`drv-feature-item-${gi}-${ii}`}>
                        <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">{item.icon}</svg>
                        <div><h4>{item.title}</h4><p>{item.desc}</p></div>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* GET STARTED */}
        <section className="sec tight" id="start" data-testid="drv-start-section">
          <div className="wrap">
            <div className="head">
              <p className="eyebrow">Get started</p>
              <h2>On the road in three steps.</h2>
            </div>
            <div className="start">
              <ol className="steps">
                {steps.map((s, i) => (
                  <li key={s.title} data-testid={`drv-step-${i}`}><div><h3>{s.title}</h3><p>{s.desc}</p></div></li>
                ))}
              </ol>
              <aside className="needs" data-testid="drv-needs-list">
                <span className="lbl">What you need</span>
                <ul>
                  {needsList.map((n) => (
                    <li key={n}><CheckIcon />{n}</li>
                  ))}
                </ul>
                <p className="small">Have these ready before you start and registration takes a few minutes.</p>
              </aside>
            </div>
          </div>
        </section>

        <div className="wrap"><div className="lane" /></div>

        {/* SERVICE AREAS */}
        <section className="sec" id="areas" data-testid="drv-areas-section">
          <div className="wrap">
            <div className="head">
              <p className="eyebrow">Where we are onboarding</p>
              <h2>Starting along the Lekki&ndash;Epe Expressway.</h2>
              <p>We open one area at a time so that every driver who joins gets trips. These areas are live now.</p>
            </div>
            <div className="route">
              <p className="route-name"><PinIcon />Lekki Phase 1 to Ibeju-Lekki</p>
              <ol className="stops">
                {routeStops.map((stop) => <li key={stop}>{stop}</li>)}
              </ol>
              <p className="next"><b>Mainland Lagos opens next.</b> Register now and you will be ready to go online the day your area opens.</p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="sec tight" id="faq" data-testid="drv-faq-section">
          <div className="wrap">
            <div className="head">
              <p className="eyebrow">Questions</p>
              <h2>What drivers ask us before they join.</h2>
            </div>
            <div className="faq">
              {faqs.map((f, i) => (
                <details key={f.q} open={f.open} data-testid={`drv-faq-item-${i}`}>
                  <summary data-testid={`drv-faq-question-${i}`}>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="sec tight" id="download" data-testid="drv-download-section">
          <div className="wrap">
            <div className="final">
              <p className="eyebrow">Start today</p>
              <h2 style={{ marginTop: 16 }}>Your next trip could be the first one you keep in full.</h2>
              <p>Download Nexryde, register your vehicle and take your first 15 trips free.</p>
              <div className="cta" id="finalCta" ref={finalCtaRef}>
                <StoreButtons isIOS={isIOS} testPrefix="drv-final" />
              </div>
              <a className="wa" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" data-testid="drv-whatsapp-link">
                <WhatsAppIcon />
                Questions first? Chat with our onboarding team
              </a>
              <p className="wa-num">WhatsApp <span className="num">+234 808 929 7811</span></p>
            </div>
          </div>
        </section>
      </main>

      <footer data-testid="drv-footer">
        <div className="wrap">
          <img src={LOGO_URL} alt="Nexryde" width="87" height="24" />
          <p>Nexryde is a product of Admoblord Group Limited, RC 8510116. Lagos, Nigeria.</p>
        </div>
      </footer>

      {showMobileBar && (
        <div className="mbar" data-testid="drv-mobile-sticky-bar">
          <div><strong>First 15 trips free</strong><span>Zero commission, keep every fare</span></div>
          <a
            className="btn primary"
            href={isIOS ? APPLE_STORE_URL : PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="drv-mobile-sticky-download-btn"
          >
            Download
          </a>
        </div>
      )}
    </div>
  );
}
