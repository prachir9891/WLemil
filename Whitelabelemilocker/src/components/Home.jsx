import CountUp from "./CountUp.jsx";
import { useSiteData } from "../context/SiteDataContext.jsx";
import BlogCard from "./collections/BlogCard.jsx";
import CaseStudyCard from "./collections/CaseStudyCard.jsx";
// Recreated from the publicly accessible reference page: /
export default function Home() {
  const { blogs, casestudies, faqs, hasRemote } = useSiteData();
  const featuredStudies = casestudies.slice(0, 4);
  const featuredBlogs = blogs.slice(0, 4);
  const homeFaqs = Array.isArray(faqs) ? faqs.slice(0, 10) : null;

  return (
    <main id="main-content">
      <section
        id="launch-emi"
        className="launch-emi"
        style={{ paddingTop: "100px" }}
      >
        <div className="launch-orbs" aria-hidden="true">
          <span className="orb o1"></span>
          <span className="orb o2"></span>
          <span className="orb o3"></span>
        </div>
        <div className="launch-wrap">
          <div className="launch-layout">
            <div className="launch-left">
              <h2 className="launch-title">
                {"Launch Your Own "}
                <span>{"White Label EMI Locker Platform"}</span>
                <br />
                <span className="alt">
                  {"Platform with Devolyt Technologies"}
                </span>
              </h2>
              <p className="launch-sub">
                {"Build and launch "}
                <b>{"your own White Label EMI Locker App"}</b>
                {
                  " with branded Distributor, Retailer & Customer Apps and a powerful Super Admin Panel - designed for automated EMI management, faster recovery, secure device locking, and scalable business growth."
                }
              </p>
              <div className="launch-stats" aria-label="Devolyt highlights">
                <div className="lstat">
                  <div className="lnum">
                    {"6"}
                    <span>{"+"}</span>
                  </div>
                  <div className="llbl">{"Years Experience"}</div>
                  <span className="lshine"></span>
                </div>
                <div className="lstat">
                  <div className="lnum">
                    {"22"}
                    <span>{"+"}</span>
                  </div>
                  <div className="llbl">{"Tech Specialists"}</div>
                  <span className="lshine"></span>
                </div>
                <div className="lstat">
                  <div className="lnum">
                    {"250"}
                    <span>{"+"}</span>
                  </div>
                  <div className="llbl">{"Apps Developed"}</div>
                  <span className="lshine"></span>
                </div>
                <div className="lstat">
                  <div className="lnum">
                    {"100"}
                    <span>{"%"}</span>
                  </div>
                  <div className="llbl">{"Projects Delivered"}</div>
                  <span className="lshine"></span>
                </div>
                <div className="lstat lstat-desktop-only">
                  <div className="lnum">
                    {"100"}
                    <span>{"%"}</span>
                  </div>
                  <div className="llbl">{"Client Satisfaction"}</div>
                  <span className="lshine"></span>
                </div>
              </div>
              <div className="launch-divider"></div>
              <div className="launch-pill-grid">
                <div className="launch-pill">
                  <svg
                    className="svg-inline--fa fa-shield-alt fa-w-16"
                    aria-hidden="true"
                    focusable="false"
                    data-prefix="fas"
                    data-icon="shield-alt"
                    role="img"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 512 512"
                  >
                    <path
                      fill="currentColor"
                      d="M466.5 83.7l-192-80a48.15 48.15 0 0 0-36.9 0l-192 80C27.7 91.1 16 108.6 16 128c0 198.5 114.5 335.7 221.5 380.3 11.8 4.9 25.1 4.9 36.9 0C360.1 472.6 496 349.3 496 128c0-19.4-11.7-36.9-29.5-44.3zM256.1 446.3l-.1-381 175.9 73.3c-3.3 151.4-82.1 261.1-175.8 307.7z"
                    ></path>
                  </svg>
                  <span>{"Recovery Locking : Lock/Unlock"}</span>
                </div>
                <div className="launch-pill">
                  <svg
                    className="svg-inline--fa fa-bolt fa-w-10"
                    aria-hidden="true"
                    focusable="false"
                    data-prefix="fas"
                    data-icon="bolt"
                    role="img"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 320 512"
                  >
                    <path
                      fill="currentColor"
                      d="M296 160H180.6l42.6-129.8C227.2 15 215.7 0 200 0H56C44 0 33.8 8.9 32.2 20.8l-32 240C-1.7 275.2 9.5 288 24 288h118.7L96.6 482.5c-3.6 15.2 8 29.5 23.3 29.5 8.4 0 16.4-4.4 20.8-12l176-304c9.3-15.9-2.2-36-20.7-36z"
                    ></path>
                  </svg>
                  <span>{"Fast Go‑Live : Ready Modules"}</span>
                </div>
                <div className="launch-pill">
                  <svg
                    className="svg-inline--fa fa-mobile-alt fa-w-10"
                    aria-hidden="true"
                    focusable="false"
                    data-prefix="fas"
                    data-icon="mobile-alt"
                    role="img"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 320 512"
                  >
                    <path
                      fill="currentColor"
                      d="M272 0H48C21.5 0 0 21.5 0 48v416c0 26.5 21.5 48 48 48h224c26.5 0 48-21.5 48-48V48c0-26.5-21.5-48-48-48zM160 480c-17.7 0-32-14.3-32-32s14.3-32 32-32 32 14.3 32 32-14.3 32-32 32zm112-108c0 6.6-5.4 12-12 12H60c-6.6 0-12-5.4-12-12V60c0-6.6 5.4-12 12-12h200c6.6 0 12 5.4 12 12v312z"
                    ></path>
                  </svg>
                  <span>{"Running Activation : No Reset"}</span>
                </div>
                <div className="launch-pill">
                  <svg
                    className="svg-inline--fa fa-users-cog fa-w-20"
                    aria-hidden="true"
                    focusable="false"
                    data-prefix="fas"
                    data-icon="users-cog"
                    role="img"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 640 512"
                  >
                    <path
                      fill="currentColor"
                      d="M610.5 341.3c2.6-14.1 2.6-28.5 0-42.6l25.8-14.9c3-1.7 4.3-5.2 3.3-8.5-6.7-21.6-18.2-41.2-33.2-57.4-2.3-2.5-6-3.1-9-1.4l-25.8 14.9c-10.9-9.3-23.4-16.5-36.9-21.3v-29.8c0-3.4-2.4-6.4-5.7-7.1-22.3-5-45-4.8-66.2 0-3.3.7-5.7 3.7-5.7 7.1v29.8c-13.5 4.8-26 12-36.9 21.3l-25.8-14.9c-2.9-1.7-6.7-1.1-9 1.4-15 16.2-26.5 35.8-33.2 57.4-1 3.3.4 6.8 3.3 8.5l25.8 14.9c-2.6 14.1-2.6 28.5 0 42.6l-25.8 14.9c-3 1.7-4.3 5.2-3.3 8.5 6.7 21.6 18.2 41.1 33.2 57.4 2.3 2.5 6 3.1 9 1.4l25.8-14.9c10.9 9.3 23.4 16.5 36.9 21.3v29.8c0 3.4 2.4 6.4 5.7 7.1 22.3 5 45 4.8 66.2 0 3.3-.7 5.7-3.7 5.7-7.1v-29.8c13.5-4.8 26-12 36.9-21.3l25.8 14.9c2.9 1.7 6.7 1.1 9-1.4 15-16.2 26.5-35.8 33.2-57.4 1-3.3-.4-6.8-3.3-8.5l-25.8-14.9zM496 368.5c-26.8 0-48.5-21.8-48.5-48.5s21.8-48.5 48.5-48.5 48.5 21.8 48.5 48.5-21.7 48.5-48.5 48.5zM96 224c35.3 0 64-28.7 64-64s-28.7-64-64-64-64 28.7-64 64 28.7 64 64 64zm224 32c1.9 0 3.7-.5 5.6-.6 8.3-21.7 20.5-42.1 36.3-59.2 7.4-8 17.9-12.6 28.9-12.6 6.9 0 13.7 1.8 19.6 5.3l7.9 4.6c.8-.5 1.6-.9 2.4-1.4 7-14.6 11.2-30.8 11.2-48 0-61.9-50.1-112-112-112S208 82.1 208 144c0 61.9 50.1 112 112 112zm105.2 194.5c-2.3-1.2-4.6-2.6-6.8-3.9-8.2 4.8-15.3 9.8-27.5 9.8-10.9 0-21.4-4.6-28.9-12.6-18.3-19.8-32.3-43.9-40.2-69.6-10.7-34.5 24.9-49.7 25.8-50.3-.1-2.6-.1-5.2 0-7.8l-7.9-4.6c-3.8-2.2-7-5-9.8-8.1-3.3.2-6.5.6-9.8.6-24.6 0-47.6-6-68.5-16h-8.3C179.6 288 128 339.6 128 403.2V432c0 26.5 21.5 48 48 48h255.4c-3.7-6-6.2-12.8-6.2-20.3v-9.2zM173.1 274.6C161.5 263.1 145.6 256 128 256H64c-35.3 0-64 28.7-64 64v32c0 17.7 14.3 32 32 32h65.9c6.3-47.4 34.9-87.3 75.2-109.4z"
                    ></path>
                  </svg>
                  <span>{"Retailer Control : EMI + Device"}</span>
                </div>
                <div className="launch-pill">
                  <svg
                    className="svg-inline--fa fa-lock fa-w-14"
                    aria-hidden="true"
                    focusable="false"
                    data-prefix="fas"
                    data-icon="lock"
                    role="img"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 448 512"
                  >
                    <path
                      fill="currentColor"
                      d="M400 224h-24v-72C376 68.2 307.8 0 224 0S72 68.2 72 152v72H48c-26.5 0-48 21.5-48 48v192c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48V272c0-26.5-21.5-48-48-48zm-104 0H152v-72c0-39.7 32.3-72 72-72s72 32.3 72 72v72z"
                    ></path>
                  </svg>
                  <span>{"Secure APIs : ZTE • eMandate • IMEI"}</span>
                </div>
                <div className="launch-pill">
                  <svg
                    className="svg-inline--fa fa-layer-group fa-w-16"
                    aria-hidden="true"
                    focusable="false"
                    data-prefix="fas"
                    data-icon="layer-group"
                    role="img"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 512 512"
                  >
                    <path
                      fill="currentColor"
                      d="M12.41 148.02l232.94 105.67c6.8 3.09 14.49 3.09 21.29 0l232.94-105.67c16.55-7.51 16.55-32.52 0-40.03L266.65 2.31a25.607 25.607 0 0 0-21.29 0L12.41 107.98c-16.55 7.51-16.55 32.53 0 40.04zm487.18 88.28l-58.09-26.33-161.64 73.27c-7.56 3.43-15.59 5.17-23.86 5.17s-16.29-1.74-23.86-5.17L70.51 209.97l-58.1 26.33c-16.55 7.5-16.55 32.5 0 40l232.94 105.59c6.8 3.08 14.49 3.08 21.29 0L499.59 276.3c16.55-7.5 16.55-32.5 0-40zm0 127.8l-57.87-26.23-161.86 73.37c-7.56 3.43-15.59 5.17-23.86 5.17s-16.29-1.74-23.86-5.17L70.29 337.87 12.41 364.1c-16.55 7.5-16.55 32.5 0 40l232.94 105.59c6.8 3.08 14.49 3.08 21.29 0L499.59 404.1c16.55-7.5 16.55-32.5 0-40z"
                    ></path>
                  </svg>
                  <span>{"Scalable Setup : Multi‑Branch"}</span>
                </div>
              </div>
            </div>
            <aside className="launch-visual" aria-label="Launch visual">
              <div className="launch-visual-frame">
                <img
                  src="/assets/why-choose-us.webp"
                  srcSet="/assets/why-choose-us-640.webp 640w, /assets/why-choose-us.webp 1200w"
                  sizes="(max-width: 768px) 100vw, 600px"
                  alt="White Label EMI Locker preview"
                  fetchpriority="high"
                  decoding="async"
                  width="1200"
                  height="673"
                  className="launch-visual-img"
                />
              </div>
            </aside>
          </div>
        </div>
      </section>
      <section id="emi-suite" className="emi-suite">
        <div className="emi-wrap">
          <p className="emi-sub" style={{ fontWeight: "1000" }}>
            {
              "Build your complete EMI ecosystem — Distributor, Retailer, and Customer Apps with a powerful Super Admin Panel. Simple to use, secure, and ready to scale for real business growth."
            }
          </p>
          <div className="emi-grid">
            <a href="#emi-suite" className="emi-card-link">
              <article className="emi-card" style={{ "--accent": "#6ea8ff" }}>
                <div className="emi-media">
                  <img
                    src="/assets/Distributor-App-Features.webp"
                    alt="Distributor App"
                    width="700"
                    height="403"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="emi-ribbon">{"Distributor"}</span>
                </div>
                <header className="emi-head">
                  <h3 style={{ textAlign: "center" }}>
                    {"Distributor App — Features"}
                  </h3>
                </header>
                <ul className="emi-list">
                  <li>
                    {"📲 "}
                    <b>{"Dashboard Overview"}</b>
                  </li>
                  <li>{"👥 Retailer Management"}</li>
                  <li>{"💰 EMI Tracking"}</li>
                  <li>{"💸 Commission Report"}</li>
                  <li>{"🔐 Lock / Unlock Control"}</li>
                  <li>{"📦 Package Management"}</li>
                  <li>{"🧾 Payment & Invoice Records"}</li>
                  <li>{"📊 Analytics Dashboard"}</li>
                  <li>{"🧑‍💼 Distributor Staff Login"}</li>
                </ul>
              </article>
            </a>
            <a href="#emi-suite" className="emi-card-link">
              <article className="emi-card" style={{ "--accent": "#ffd27a" }}>
                <div className="emi-media">
                  <img
                    src="/assets/Retailer-App-Features.webp"
                    alt="Retailer App"
                    width="700"
                    height="403"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="emi-ribbon">{"Retailer"}</span>
                </div>
                <header className="emi-head">
                  <h3 style={{ textAlign: "center" }}>
                    {"Retailer App — Features"}
                  </h3>
                </header>
                <ul className="emi-list">
                  <li>
                    {"📱 "}
                    <b>{"Dashboard Summary"}</b>
                  </li>
                  <li>{"👤 Customer Management"}</li>
                  <li>{"💰 EMI Tracking"}</li>
                  <li>{"🔒 Remote Lock / Unlock"}</li>
                  <li>{"🧾 Payment Collection"}</li>
                  <li>{"📦 Plan & Package Control"}</li>
                  <li>{"📈 Sales Report"}</li>
                  <li>{"🔔 Smart Notifications"}</li>
                  <li>{"🌐 Multi-Language Interface"}</li>
                </ul>
              </article>
            </a>
            <a href="#emi-suite" className="emi-card-link">
              <article className="emi-card" style={{ "--accent": "#b9f0ff" }}>
                <div className="emi-media">
                  <img
                    src="/assets/Customer1-App-Features.webp"
                    alt="Customer App"
                    width="700"
                    height="403"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="emi-ribbon">{"Customer"}</span>
                </div>
                <header className="emi-head">
                  <h3 style={{ textAlign: "center" }}>
                    {"Customer App — Features"}
                  </h3>
                </header>
                <ul className="emi-list">
                  <li>
                    {"📲 "}
                    <b>{"Login & Profile"}</b>
                  </li>
                  <li>{"💳 EMI Status View"}</li>
                  <li>{"💵 Online Payment Support"}</li>
                  <li>{"🔐 Lock / Unlock Display"}</li>
                  <li>{"📅 EMI Reminder Notifications"}</li>
                  <li>{"🧾 Download Receipt"}</li>
                  <li>{"📞 Support & Help Center"}</li>
                  <li>{"🌙 Low Data & Battery Mode"}</li>
                  <li>{"🔄 Sync with Retailer"}</li>
                </ul>
              </article>
            </a>
            <a href="#emi-suite" className="emi-card-link">
              <article className="emi-card" style={{ "--accent": "#e5d3ff" }}>
                <div className="emi-media">
                  <img
                    src="/assets/admin-panel-App-Features.webp"
                    alt="Super Admin Panel"
                    width="700"
                    height="403"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="emi-ribbon">{"Admin"}</span>
                </div>
                <header className="emi-head">
                  <h3 style={{ textAlign: "center" }}>
                    {"Admin Panel — Features"}
                  </h3>
                </header>
                <ul className="emi-list">
                  <li>
                    {"🧑‍💻 "}
                    <b>{"Multi-User Access Control"}</b>
                  </li>
                  <li>{"📊 Analytics Dashboard"}</li>
                  <li>{"🌍 Role-Based Reports"}</li>
                  <li>{"💰 Payment Overview"}</li>
                  <li>{"🔐 Lock System Control"}</li>
                  <li>{"⚙️ Plan & Package Setup"}</li>
                  <li>{"🔔 Notification Broadcast"}</li>
                  <li>{"🧾 Invoice & Tax Reports"}</li>
                  <li>{"🛠️ System Settings"}</li>
                </ul>
              </article>
            </a>
          </div>
        </div>
      </section>
      <section
        id="video-gallery"
        className="vg"
        aria-label="Instagram Episodes"
      >
        <div className="vg-wrap">
          <header className="vg-head">
            <h2 className="vg-title">
              {"Watch the "}
              <span>{"White Label EMI Locker"}</span>
              {" Episodes"}
            </h2>
            <p className="vg-sub">
              {
                "Explore all episodes in vertical reel format. Tap any card to watch the full reel on Instagram."
              }
            </p>
          </header>
          <div className="vg-reels" aria-label="Instagram Reels">
            <article
              className="vg-reel"
              data-url="https://www.instagram.com/p/DRGEgcEEhaa/"
              aria-label="Episode 1 – Introduction"
            >
              <div className="vg-reel-frame">
                <iframe
                  title="Episode 1 – Introduction"
                  src="https://www.instagram.com/p/DRGEgcEEhaa/embed/"
                  loading="lazy"
                  allowtransparency="true"
                  allowFullScreen
                  scrolling="no"
                ></iframe>
              </div>
              <div className="vg-reel-meta">
                <a
                  href="https://www.instagram.com/p/DRGEgcEEhaa/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vg-reel-title-link"
                >
                  <div className="vg-reel-title">
                    {"Episode 1 – Introduction"}
                  </div>
                  <div className="vg-reel-open">{"Open on Instagram"}</div>
                </a>
              </div>
            </article>
            <article
              className="vg-reel"
              data-url="https://www.instagram.com/p/DRHWyLoiGye/"
              aria-label="Episode 2 – Distributor App"
            >
              <div className="vg-reel-frame">
                <iframe
                  title="Episode 2 – Distributor App"
                  src="https://www.instagram.com/p/DRHWyLoiGye/embed/"
                  loading="lazy"
                  allowtransparency="true"
                  allowFullScreen
                  scrolling="no"
                ></iframe>
              </div>
              <div className="vg-reel-meta">
                <a
                  href="https://www.instagram.com/p/DRHWyLoiGye/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vg-reel-title-link"
                >
                  <div className="vg-reel-title">
                    {"Episode 2 – Distributor App"}
                  </div>
                  <div className="vg-reel-open">{"Open on Instagram"}</div>
                </a>
              </div>
            </article>
            <article
              className="vg-reel"
              data-url="https://www.instagram.com/p/DRJ_S5FiYAa/"
              aria-label="Episode 3 – Retailer App"
            >
              <div className="vg-reel-frame">
                <iframe
                  title="Episode 3 – Retailer App"
                  src="https://www.instagram.com/p/DRJ_S5FiYAa/embed/"
                  loading="lazy"
                  allowtransparency="true"
                  allowFullScreen
                  scrolling="no"
                ></iframe>
              </div>
              <div className="vg-reel-meta">
                <a
                  href="https://www.instagram.com/p/DRJ_S5FiYAa/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vg-reel-title-link"
                >
                  <div className="vg-reel-title">
                    {"Episode 3 – Retailer App"}
                  </div>
                  <div className="vg-reel-open">{"Open on Instagram"}</div>
                </a>
              </div>
            </article>
            <article
              className="vg-reel"
              data-url="https://www.instagram.com/p/DRRrWomiBI2/"
              aria-label="Episode 4 – Customer App"
            >
              <div className="vg-reel-frame">
                <iframe
                  title="Episode 4 – Customer App"
                  src="https://www.instagram.com/p/DRRrWomiBI2/embed/"
                  loading="lazy"
                  allowtransparency="true"
                  allowFullScreen
                  scrolling="no"
                ></iframe>
              </div>
              <div className="vg-reel-meta">
                <a
                  href="https://www.instagram.com/p/DRRrWomiBI2/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vg-reel-title-link"
                >
                  <div className="vg-reel-title">
                    {"Episode 4 – Customer App"}
                  </div>
                  <div className="vg-reel-open">{"Open on Instagram"}</div>
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section id="why-choose-us" className="wcu" aria-label="Why Choose Us">
        <div className="wcu-orbs" aria-hidden="true">
          <span className="orb o1"></span>
          <span className="orb o2"></span>
          <span className="orb o3"></span>
          <span className="orb o4"></span>
        </div>
        <div className="wcu-wrap">
          <header className="wcu-head">
            <h2 className="wcu-title">
              {"Why Choose "}
              <a
                href="https://devolyt.com"
                rel="author"
                style={{ color: "blue" }}
              >
                {"Devolyt"}
              </a>
              {" for "}
              <span className="alt">{"White Label EMI Locker"}</span>
            </h2>
            <p className="wcu-sub">
              <a
                href="https://devolyt.com"
                rel="author"
                style={{ color: "blue", fontWeight: "bold" }}
              >
                {"Devolyt Technologies"}
              </a>
              {" provides "}
              <span style={{ color: "black", fontWeight: "bold" }}>
                {"White Label EMI Locker App Development"}
              </span>
              {
                " solutions for EMI recovery and device management. Our ecosystem includes "
              }
              <span style={{ color: "black", fontWeight: "bold" }}>
                {"Distributor, Retailer, and Customer Apps"}
              </span>
              {" , along with a powerful "}
              <span style={{ color: "black", fontWeight: "bold" }}>
                {"Super Admin Panel"}
              </span>
              {" to manage operations from one place. Led by "}
              <a
                href="https://adityagupta.co.in"
                rel="author"
                style={{ color: "blue", fontWeight: "bold" }}
              >
                {"Aditya Gupta"}
              </a>
              {", "}
              <span style={{ color: "black", fontWeight: "bold" }}>
                {"Founder & CEO"}
              </span>
              {
                ", we build secure and scalable solutions with features such as device locking, phone activation, IMEI binding, secure integrations and automated recovery support. Our solutions are designed to help EMI and lending businesses launch their own branded apps faster, simplify recovery operations, improve control and scale their business with confidence."
              }
            </p>
          </header>
          <div className="wcu-stats" aria-label="Devolyt performance stats">
            <div className="wcu-stat">
              <div className="wcu-num">
                <CountUp value={6} />
                <span className="wcu-suf">{"+"}</span>
              </div>
              <div className="wcu-lbl">{"Years Experience"}</div>
            </div>
            <div className="wcu-stat">
              <div className="wcu-num">
                <CountUp value={22} />
                <span className="wcu-suf">{"+"}</span>
              </div>
              <div className="wcu-lbl">{"Tech Specialists"}</div>
            </div>
            <div className="wcu-stat">
              <div className="wcu-num">
                <CountUp value={37} />
                <span className="wcu-suf">{"+"}</span>
              </div>
              <div className="wcu-lbl">{"EMI App Delivered"}</div>
            </div>
            <div className="wcu-stat">
              <div className="wcu-num">
                <CountUp value={7} />
                <span className="wcu-suf">{"+"}</span>
              </div>
              <div className="wcu-lbl">{"Countries Served"}</div>
            </div>
            <div className="wcu-stat">
              <div className="wcu-num">
                <CountUp value={100} />
                <span className="wcu-suf">{"%"}</span>
              </div>
              <div className="wcu-lbl">{"Projects Delivered"}</div>
            </div>
            <div className="wcu-stat wcu-desktop-only">
              <div className="wcu-num">
                <CountUp value={100} />
                <span className="wcu-suf">{"%"}</span>
              </div>
              <div className="wcu-lbl">{"Client Satisfaction"}</div>
            </div>
          </div>
          <div className="wcu-grid">
            <div className="wcu-media" aria-hidden="true">
              <div className="wcu-frame">
                <img
                  src="/assets/why-choose-us.webp"
                  srcSet="/assets/why-choose-us-640.webp 640w, /assets/why-choose-us.webp 1200w"
                  sizes="(max-width: 768px) 100vw, 600px"
                  alt="Why Choose Us"
                  width="600"
                  height="337"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
            <div className="wcu-content">
              <div className="wcu-right">
                <div className="wcu-right-left">
                  <ul
                    className="wcu-feature-grid"
                    aria-label="Why Choose Us highlights"
                  >
                    <li>
                      <svg
                        className="svg-inline--fa fa-shield-alt fa-w-16"
                        aria-hidden="true"
                        focusable="false"
                        data-prefix="fas"
                        data-icon="shield-alt"
                        role="img"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 512 512"
                      >
                        <path
                          fill="currentColor"
                          d="M466.5 83.7l-192-80a48.15 48.15 0 0 0-36.9 0l-192 80C27.7 91.1 16 108.6 16 128c0 198.5 114.5 335.7 221.5 380.3 11.8 4.9 25.1 4.9 36.9 0C360.1 472.6 496 349.3 496 128c0-19.4-11.7-36.9-29.5-44.3zM256.1 446.3l-.1-381 175.9 73.3c-3.3 151.4-82.1 261.1-175.8 307.7z"
                        ></path>
                      </svg>
                      {"Recovery-First Locking : Lock / Unlock Control"}
                    </li>
                    <li>
                      <svg
                        className="svg-inline--fa fa-bolt fa-w-10"
                        aria-hidden="true"
                        focusable="false"
                        data-prefix="fas"
                        data-icon="bolt"
                        role="img"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 320 512"
                      >
                        <path
                          fill="currentColor"
                          d="M296 160H180.6l42.6-129.8C227.2 15 215.7 0 200 0H56C44 0 33.8 8.9 32.2 20.8l-32 240C-1.7 275.2 9.5 288 24 288h118.7L96.6 482.5c-3.6 15.2 8 29.5 23.3 29.5 8.4 0 16.4-4.4 20.8-12l176-304c9.3-15.9-2.2-36-20.7-36z"
                        ></path>
                      </svg>
                      {"Fast Deployment : Ready Modules & Quick Go-Live"}
                    </li>
                    <li>
                      <svg
                        className="svg-inline--fa fa-crown fa-w-20"
                        aria-hidden="true"
                        focusable="false"
                        data-prefix="fas"
                        data-icon="crown"
                        role="img"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 640 512"
                      >
                        <path
                          fill="currentColor"
                          d="M528 448H112c-8.8 0-16 7.2-16 16v32c0 8.8 7.2 16 16 16h416c8.8 0 16-7.2 16-16v-32c0-8.8-7.2-16-16-16zm64-320c-26.5 0-48 21.5-48 48 0 7.1 1.6 13.7 4.4 19.8L476 239.2c-15.4 9.2-35.3 4-44.2-11.6L350.3 85C361 76.2 368 63 368 48c0-26.5-21.5-48-48-48s-48 21.5-48 48c0 15 7 28.2 17.7 37l-81.5 142.6c-8.9 15.6-28.9 20.8-44.2 11.6l-72.3-43.4c2.7-6 4.4-12.7 4.4-19.8 0-26.5-21.5-48-48-48S0 149.5 0 176s21.5 48 48 48c2.6 0 5.2-.4 7.7-.8L128 416h384l72.3-192.8c2.5.4 5.1.8 7.7.8 26.5 0 48-21.5 48-48s-21.5-48-48-48z"
                        ></path>
                      </svg>
                      {"100% Custom Branding : Your Brand, Your Ownership"}
                    </li>
                    <li>
                      <svg
                        className="svg-inline--fa fa-chart-line fa-w-16"
                        aria-hidden="true"
                        focusable="false"
                        data-prefix="fas"
                        data-icon="chart-line"
                        role="img"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 512 512"
                      >
                        <path
                          fill="currentColor"
                          d="M496 384H64V80c0-8.84-7.16-16-16-16H16C7.16 64 0 71.16 0 80v336c0 17.67 14.33 32 32 32h464c8.84 0 16-7.16 16-16v-32c0-8.84-7.16-16-16-16zM464 96H345.94c-21.38 0-32.09 25.85-16.97 40.97l32.4 32.4L288 242.75l-73.37-73.37c-12.5-12.5-32.76-12.5-45.25 0l-68.69 68.69c-6.25 6.25-6.25 16.38 0 22.63l22.62 22.62c6.25 6.25 16.38 6.25 22.63 0L192 237.25l73.37 73.37c12.5 12.5 32.76 12.5 45.25 0l96-96 32.4 32.4c15.12 15.12 40.97 4.41 40.97-16.97V112c.01-8.84-7.15-16-15.99-16z"
                        ></path>
                      </svg>
                      {"Dashboard & Reports : Collections & EMI Insights"}
                    </li>
                    <li>
                      <svg
                        className="svg-inline--fa fa-mobile-alt fa-w-10"
                        aria-hidden="true"
                        focusable="false"
                        data-prefix="fas"
                        data-icon="mobile-alt"
                        role="img"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 320 512"
                      >
                        <path
                          fill="currentColor"
                          d="M272 0H48C21.5 0 0 21.5 0 48v416c0 26.5 21.5 48 48 48h224c26.5 0 48-21.5 48-48V48c0-26.5-21.5-48-48-48zM160 480c-17.7 0-32-14.3-32-32s14.3-32 32-32 32 14.3 32 32-14.3 32-32 32zm112-108c0 6.6-5.4 12-12 12H60c-6.6 0-12-5.4-12-12V60c0-6.6 5.4-12 12-12h200c6.6 0 12 5.4 12 12v312z"
                        ></path>
                      </svg>
                      {"Running Phone Activation : No Reset Required"}
                    </li>
                    <li>
                      <svg
                        className="svg-inline--fa fa-lock fa-w-14"
                        aria-hidden="true"
                        focusable="false"
                        data-prefix="fas"
                        data-icon="lock"
                        role="img"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 448 512"
                      >
                        <path
                          fill="currentColor"
                          d="M400 224h-24v-72C376 68.2 307.8 0 224 0S72 68.2 72 152v72H48c-26.5 0-48 21.5-48 48v192c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48V272c0-26.5-21.5-48-48-48zm-104 0H152v-72c0-39.7 32.3-72 72-72s72 32.3 72 72v72z"
                        ></path>
                      </svg>
                      {"Secure Integrations : ZTE, eMandate & IMEI Binding"}
                    </li>
                    <li>
                      <svg
                        className="svg-inline--fa fa-user-shield fa-w-20"
                        aria-hidden="true"
                        focusable="false"
                        data-prefix="fas"
                        data-icon="user-shield"
                        role="img"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 640 512"
                      >
                        <path
                          fill="currentColor"
                          d="M622.3 271.1l-115.2-45c-4.1-1.6-12.6-3.7-22.2 0l-115.2 45c-10.7 4.2-17.7 14-17.7 24.9 0 111.6 68.7 188.8 132.9 213.9 9.6 3.7 18 1.6 22.2 0C558.4 489.9 640 420.5 640 296c0-10.9-7-20.7-17.7-24.9zM496 462.4V273.3l95.5 37.3c-5.6 87.1-60.9 135.4-95.5 151.8zM224 256c70.7 0 128-57.3 128-128S294.7 0 224 0 96 57.3 96 128s57.3 128 128 128zm96 40c0-2.5.8-4.8 1.1-7.2-2.5-.1-4.9-.8-7.5-.8h-16.7c-22.2 10.2-46.9 16-72.9 16s-50.6-5.8-72.9-16h-16.7C60.2 288 0 348.2 0 422.4V464c0 26.5 21.5 48 48 48h352c6.8 0 13.3-1.5 19.2-4-54-42.9-99.2-116.7-99.2-212z"
                        ></path>
                      </svg>
                      {"Retailer-Level Control : Device & EMI Management"}
                    </li>
                    <li>
                      <svg
                        className="svg-inline--fa fa-bell fa-w-14"
                        aria-hidden="true"
                        focusable="false"
                        data-prefix="fas"
                        data-icon="bell"
                        role="img"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 448 512"
                      >
                        <path
                          fill="currentColor"
                          d="M224 512c35.32 0 63.97-28.65 63.97-64H160.03c0 35.35 28.65 64 63.97 64zm215.39-149.71c-19.32-20.76-55.47-51.99-55.47-154.29 0-77.7-54.48-139.9-127.94-155.16V32c0-17.67-14.32-32-31.98-32s-31.98 14.33-31.98 32v20.84C118.56 68.1 64.08 130.3 64.08 208c0 102.3-36.15 133.53-55.47 154.29-6 6.45-8.66 14.16-8.61 21.71.11 16.4 12.98 32 32.1 32h383.8c19.12 0 32-15.6 32.1-32 .05-7.55-2.61-15.27-8.61-21.71z"
                        ></path>
                      </svg>
                      {"Auto EMI Reminders : SMS / App Notifications"}
                    </li>
                    <li>
                      <svg
                        className="svg-inline--fa fa-users-cog fa-w-20"
                        aria-hidden="true"
                        focusable="false"
                        data-prefix="fas"
                        data-icon="users-cog"
                        role="img"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 640 512"
                      >
                        <path
                          fill="currentColor"
                          d="M610.5 341.3c2.6-14.1 2.6-28.5 0-42.6l25.8-14.9c3-1.7 4.3-5.2 3.3-8.5-6.7-21.6-18.2-41.2-33.2-57.4-2.3-2.5-6-3.1-9-1.4l-25.8 14.9c-10.9-9.3-23.4-16.5-36.9-21.3v-29.8c0-3.4-2.4-6.4-5.7-7.1-22.3-5-45-4.8-66.2 0-3.3.7-5.7 3.7-5.7 7.1v29.8c-13.5 4.8-26 12-36.9 21.3l-25.8-14.9c-2.9-1.7-6.7-1.1-9 1.4-15 16.2-26.5 35.8-33.2 57.4-1 3.3.4 6.8 3.3 8.5l25.8 14.9c-2.6 14.1-2.6 28.5 0 42.6l-25.8 14.9c-3 1.7-4.3 5.2-3.3 8.5 6.7 21.6 18.2 41.1 33.2 57.4 2.3 2.5 6 3.1 9 1.4l25.8-14.9c10.9 9.3 23.4 16.5 36.9 21.3v29.8c0 3.4 2.4 6.4 5.7 7.1 22.3 5 45 4.8 66.2 0 3.3-.7 5.7-3.7 5.7-7.1v-29.8c13.5-4.8 26-12 36.9-21.3l25.8 14.9c2.9 1.7 6.7 1.1 9-1.4 15-16.2 26.5-35.8 33.2-57.4 1-3.3-.4-6.8-3.3-8.5l-25.8-14.9zM496 368.5c-26.8 0-48.5-21.8-48.5-48.5s21.8-48.5 48.5-48.5 48.5 21.8 48.5 48.5-21.7 48.5-48.5 48.5zM96 224c35.3 0 64-28.7 64-64s-28.7-64-64-64-64 28.7-64 64 28.7 64 64 64zm224 32c1.9 0 3.7-.5 5.6-.6 8.3-21.7 20.5-42.1 36.3-59.2 7.4-8 17.9-12.6 28.9-12.6 6.9 0 13.7 1.8 19.6 5.3l7.9 4.6c.8-.5 1.6-.9 2.4-1.4 7-14.6 11.2-30.8 11.2-48 0-61.9-50.1-112-112-112S208 82.1 208 144c0 61.9 50.1 112 112 112zm105.2 194.5c-2.3-1.2-4.6-2.6-6.8-3.9-8.2 4.8-15.3 9.8-27.5 9.8-10.9 0-21.4-4.6-28.9-12.6-18.3-19.8-32.3-43.9-40.2-69.6-10.7-34.5 24.9-49.7 25.8-50.3-.1-2.6-.1-5.2 0-7.8l-7.9-4.6c-3.8-2.2-7-5-9.8-8.1-3.3.2-6.5.6-9.8.6-24.6 0-47.6-6-68.5-16h-8.3C179.6 288 128 339.6 128 403.2V432c0 26.5 21.5 48 48 48h255.4c-3.7-6-6.2-12.8-6.2-20.3v-9.2zM173.1 274.6C161.5 263.1 145.6 256 128 256H64c-35.3 0-64 28.7-64 64v32c0 17.7 14.3 32 32 32h65.9c6.3-47.4 34.9-87.3 75.2-109.4z"
                        ></path>
                      </svg>
                      {"Role-Based Access : Admin, Distributor & Retailer"}
                    </li>
                    <li>
                      <svg
                        className="svg-inline--fa fa-layer-group fa-w-16"
                        aria-hidden="true"
                        focusable="false"
                        data-prefix="fas"
                        data-icon="layer-group"
                        role="img"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 512 512"
                      >
                        <path
                          fill="currentColor"
                          d="M12.41 148.02l232.94 105.67c6.8 3.09 14.49 3.09 21.29 0l232.94-105.67c16.55-7.51 16.55-32.52 0-40.03L266.65 2.31a25.607 25.607 0 0 0-21.29 0L12.41 107.98c-16.55 7.51-16.55 32.53 0 40.04zm487.18 88.28l-58.09-26.33-161.64 73.27c-7.56 3.43-15.59 5.17-23.86 5.17s-16.29-1.74-23.86-5.17L70.51 209.97l-58.1 26.33c-16.55 7.5-16.55 32.5 0 40l232.94 105.59c6.8 3.08 14.49 3.08 21.29 0L499.59 276.3c16.55-7.5 16.55-32.5 0-40zm0 127.8l-57.87-26.23-161.86 73.37c-7.56 3.43-15.59 5.17-23.86 5.17s-16.29-1.74-23.86-5.17L70.29 337.87 12.41 364.1c-16.55 7.5-16.55 32.5 0 40l232.94 105.59c6.8 3.08 14.49 3.08 21.29 0L499.59 404.1c16.55-7.5 16.55-32.5 0-40z"
                        ></path>
                      </svg>
                      {"Scalable Architecture : Multi-Branch Ready"}
                    </li>
                    <li>
                      <svg
                        className="svg-inline--fa fa-shield-virus fa-w-16"
                        aria-hidden="true"
                        focusable="false"
                        data-prefix="fas"
                        data-icon="shield-virus"
                        role="img"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 512 512"
                      >
                        <g>
                          <path
                            fill="currentColor"
                            d="M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"
                          ></path>
                          <circle
                            fill="currentColor"
                            cx="256"
                            cy="364"
                            r="28"
                          ></circle>
                          <path
                            fill="currentColor"
                            opacity="1"
                            d="M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"
                          ></path>
                        </g>
                      </svg>
                      {"High Security : Encrypted APIs & Data Protection"}
                    </li>
                    <li>
                      <svg
                        className="svg-inline--fa fa-headset fa-w-16"
                        aria-hidden="true"
                        focusable="false"
                        data-prefix="fas"
                        data-icon="headset"
                        role="img"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 512 512"
                      >
                        <path
                          fill="currentColor"
                          d="M192 208c0-17.67-14.33-32-32-32h-16c-35.35 0-64 28.65-64 64v48c0 35.35 28.65 64 64 64h16c17.67 0 32-14.33 32-32V208zm176 144c35.35 0 64-28.65 64-64v-48c0-35.35-28.65-64-64-64h-16c-17.67 0-32 14.33-32 32v112c0 17.67 14.33 32 32 32h16zM256 0C113.18 0 4.58 118.83 0 256v16c0 8.84 7.16 16 16 16h16c8.84 0 16-7.16 16-16v-16c0-114.69 93.31-208 208-208s208 93.31 208 208h-.12c.08 2.43.12 165.72.12 165.72 0 23.35-18.93 42.28-42.28 42.28H320c0-26.51-21.49-48-48-48h-32c-26.51 0-48 21.49-48 48s21.49 48 48 48h181.72c49.86 0 90.28-40.42 90.28-90.28V256C507.42 118.83 398.82 0 256 0z"
                        ></path>
                      </svg>
                      {"Post-Launch Support : 1-Year Maintenance Included"}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="clients" className="brands-premium">
        <div
          style={{
            maxWidth: "90%",
            margin: "0 auto",
            textAlign: "center",
            width: "100%",
          }}
        >
          <div className="brands-head">
            <h2 className="brands-title">{"Trusted by Leading Brands"}</h2>
          </div>
          <p style={{ fontSize: "15px", color: "#555", marginBottom: "10px" }}>
            {
              "We’ve proudly worked with top universities, startups, and growing businesses across India."
            }
          </p>
          <div className="clients-slider">
            <div className="clients-track">
              <div className="client">
                <img
                  src="/assets/galgotias-university-logo.webp"
                  alt="Galgotias University"
                  width="160"
                  height="70"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="client">
                <img
                  src="/assets/Franchizo-Logo.webp"
                  alt="Franchizo"
                  width="160"
                  height="70"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="client">
                <img
                  src="/assets/idcindia.webp"
                  alt="IDC India"
                  width="160"
                  height="70"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="client">
                <img
                  src="/assets/astroswamig-logo.webp"
                  alt="Astroswamig"
                  width="160"
                  height="70"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="client">
                <img
                  src="/assets/caregenex-logo.webp"
                  alt="Caregenex"
                  width="160"
                  height="70"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="client">
                <img
                  src="/assets/satvacart-logo.webp"
                  alt="Satvacart"
                  width="160"
                  height="70"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="client">
                <img
                  src="/assets/Indolite-logo.webp"
                  alt="Indolite"
                  width="160"
                  height="70"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="client">
                <img
                  src="/assets/URBO-sKOOn-logo.webp"
                  alt="URBO sKOOn"
                  width="160"
                  height="70"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="client">
                <img
                  src="/assets/aap-ka-bazar-logo.webp"
                  alt="Aap Ka Bazar"
                  width="160"
                  height="70"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="client">
                <img
                  src="/assets/ordrio-logo.webp"
                  alt="Ordrio"
                  width="160"
                  height="70"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="client">
                <img
                  src="/assets/upschindimedium.webp"
                  alt="UPSC Hindi Medium"
                  width="160"
                  height="70"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="client">
                <img
                  src="/assets/thevasa-logo.webp"
                  alt="Thevasa"
                  width="160"
                  height="70"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="client">
                <img
                  src="/assets/mirrawluxe.webp"
                  alt="Mirraw Luxe"
                  width="160"
                  height="70"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="client">
                <img
                  src="/assets/assetsm0.webp"
                  alt="AssetsM0"
                  width="160"
                  height="70"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="client">
                <img
                  src="/assets/AM-Realty-Solutions.webp"
                  alt="AM Realty Solutions"
                  width="160"
                  height="70"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="client">
                <img
                  src="/assets/galgotias-university-logo.webp"
                  alt="Galgotias University"
                  width="160"
                  height="70"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="client">
                <img
                  src="/assets/Franchizo-Logo.webp"
                  alt="Franchizo"
                  width="160"
                  height="70"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="client">
                <img
                  src="/assets/idcindia.webp"
                  alt="IDC India"
                  width="160"
                  height="70"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="case-studies" className="cs" aria-label="Case Studies">
        <div className="cs-wrap">
          <div className="cs-head">
            <h2 className="cs-title">
              <span className="cs-black">{"EMI Locker Apps"}</span>
              {" - Business Case Studies"}
            </h2>
            <a href="#case-studies" className="cs-view-all">
              {"View All"}
            </a>
          </div>
          <p className="cs-sub">
            {
              "A concise overview of real‑world White Label EMI Locker implementations for finance and lending operations. Shaped by the experience of Aditya Gupta, Founder & CEO of Devolyt Technologies Private Limited, this ecosystem reflects insights from 37+ EMI Locker systems delivered and focuses on enterprise‑grade UI/UX, scalable architecture, and secure recovery workflows trusted across India."
            }
          </p>
          <div className="cs-grid" aria-label="Case study cards">
            {hasRemote && featuredStudies.length > 0 ? (
              featuredStudies.map((study) => <CaseStudyCard key={study.id} study={study} />)
            ) : (
              <>
            <article className="cs-card">
              <div className="cs-logo">
                <img
                  src="/assets/RocketPay.webp"
                  alt="RocketPay App"
                  width="679"
                  height="459"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="cs-card-inner">
                <h3 className="cs-name">{"RocketPay App"}</h3>
                <p className="cs-desc">
                  {
                    "A modern EMI-focused platform designed for fast onboarding, secure device control, and smooth EMI recovery operations. Built to support scalable lending workflows with real-time tracking, role-based access, and business-ready dashboards."
                  }
                </p>
                <span className="cs-btn">{"Read Case Study"}</span>
              </div>
            </article>
            <article className="cs-card">
              <div className="cs-logo">
                <img
                  src="/assets/Gorkha-App.webp"
                  alt="Gorkha App"
                  width="679"
                  height="459"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="cs-card-inner">
                <h3 className="cs-name">{"Gorkha App"}</h3>
                <p className="cs-desc">
                  {
                    "A robust EMI management application crafted for regional finance and distribution networks. Enables streamlined EMI monitoring, remote lock/unlock workflows, and efficient retailer-customer coordination across multiple locations."
                  }
                </p>
                <span className="cs-btn">{"Read Case Study"}</span>
              </div>
            </article>
            <article className="cs-card">
              <div className="cs-logo">
                <img
                  src="/assets/Brilliant-App.webp"
                  alt="Brilliant App"
                  width="679"
                  height="459"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="cs-card-inner">
                <h3 className="cs-name">{"Brilliant App"}</h3>
                <p className="cs-desc">
                  {
                    "A secure, enterprise-ready, scalable EMI Locker solution focused on device-level control, payment discipline, and operational transparency. Supports structured EMI cycles, automated restrictions, and analytics-driven decision making for lending businesses."
                  }
                </p>
                <span className="cs-btn">{"Read Case Study"}</span>
              </div>
            </article>
            <article className="cs-card">
              <div className="cs-logo">
                <img
                  src="/assets/Tiger-EMI-App.webp"
                  alt="Tiger EMI App"
                  width="679"
                  height="459"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="cs-card-inner">
                <h3 className="cs-name">{"Tiger EMI App"}</h3>
                <p className="cs-desc">
                  {
                    "A high-performance, fast, reliable EMI Locker ecosystem built for aggressive recovery workflows and rapid market deployment. Designed to handle large customer bases with controlled access, automated lock logic, and scalable reporting systems."
                  }
                </p>
                <span className="cs-btn">{"Read Case Study"}</span>
              </div>
            </article>
              </>
            )}
          </div>
        </div>
      </section>
      <section id="blog-section" className="blogz" aria-label="Latest Blogs">
        <div className="blogz-wrap">
          <div className="blogz-head">
            <div>
              <h2 className="blogz-title">
                {"White Label EMI Locker - "}
                <span>{"Blogs"}</span>
              </h2>
            </div>
            <a className="blogz-all" href="/blog">
              {"View All"}
            </a>
          </div>
          <div className="blogz-grid" aria-label="Blog cards">
            {hasRemote && featuredBlogs.length > 0 ? (
              featuredBlogs.map((article) => <BlogCard key={article.id} article={article} />)
            ) : (
              <>
            <article className="blogz-card">
              <a
                className="blogz-media"
                aria-label="Read: Is Your White Label Locker Software Secure? 7 Features to Check"
                href="/blog/white-label-locker-software-security-features"
              >
                <img
                  src="/cms-media/0859d587-2dc4-4f55-901b-ba8424974a22.png"
                  alt="Is Your White Label Locker Software Secure? 7 Features to Check"
                  width="679"
                  height="459"
                  loading="lazy"
                  decoding="async"
                />
                <span className="blogz-tag">
                  {"White Label EMI Locker Software"}
                </span>
              </a>
              <div className="blogz-body">
                <span className="blogz-date">{"Nov 2026"}</span>
                <h3 className="blogz-h">
                  {
                    "Is Your White Label Locker Software Secure? 7 Features to Check"
                  }
                </h3>
                <p className="blogz-d">
                  {
                    "Are you using White Label Locker Software to manage financed smartphones but unsure how secure your customer data and devices are?"
                  }
                </p>
                <a
                  className="blogz-btn"
                  href="/blog/white-label-locker-software-security-features"
                >
                  {"Read More"}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 256 512"
                    width="10"
                    height="10"
                    fill="currentColor"
                  >
                    <path d="M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34z"></path>
                  </svg>
                </a>
              </div>
            </article>
            <article className="blogz-card">
              <a
                className="blogz-media"
                aria-label="Read: Finance Locker App vs MDM Software: Which Does Your Business Need?"
                href="/blog/finance-locker-app-vs-mdm-software"
              >
                <img
                  src="/cms-media/d0d7c894-f101-46ff-aacb-acb79310fc84.png"
                  alt="Finance Locker App vs MDM Software: Which Does Your Business Need?"
                  width="679"
                  height="459"
                  loading="lazy"
                  decoding="async"
                />
                <span className="blogz-tag">
                  {"Finance Locker Software & Solutions"}
                </span>
              </a>
              <div className="blogz-body">
                <span className="blogz-date">{"Nov 2026"}</span>
                <h3 className="blogz-h">
                  {
                    "Finance Locker App vs MDM Software: Which Does Your Business Need?"
                  }
                </h3>
                <p className="blogz-d">
                  {
                    "Are you looking for software to manage financed smartphones or business devices but confused between a Finance Locker App and MDM Software?"
                  }
                </p>
                <a
                  className="blogz-btn"
                  href="/blog/finance-locker-app-vs-mdm-software"
                >
                  {"Read More"}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 256 512"
                    width="10"
                    height="10"
                    fill="currentColor"
                  >
                    <path d="M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34z"></path>
                  </svg>
                </a>
              </div>
            </article>
            <article className="blogz-card">
              <a
                className="blogz-media"
                aria-label="Read: Finance Locker App vs EMI Locker App: Is There Any Difference?"
                href="/blog/finance-locker-app-vs-emi-locker-app"
              >
                <img
                  src="/cms-media/443954c9-4ff6-4624-972f-89f00c1557d2.png"
                  alt="Finance Locker App vs EMI Locker App: Is There Any Difference?"
                  width="679"
                  height="459"
                  loading="lazy"
                  decoding="async"
                />
                <span className="blogz-tag">
                  {"Finance Locker Software & Solutions"}
                </span>
              </a>
              <div className="blogz-body">
                <span className="blogz-date">{"Nov 2026"}</span>
                <h3 className="blogz-h">
                  {
                    "Finance Locker App vs EMI Locker App: Is There Any Difference?"
                  }
                </h3>
                <p className="blogz-d">
                  {
                    "Are you selling smartphones on EMI but confused about whether to choose a Finance Locker App or an EMI Locker App?"
                  }
                </p>
                <a
                  className="blogz-btn"
                  href="/blog/finance-locker-app-vs-emi-locker-app"
                >
                  {"Read More"}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 256 512"
                    width="10"
                    height="10"
                    fill="currentColor"
                  >
                    <path d="M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34z"></path>
                  </svg>
                </a>
              </div>
            </article>
            <article className="blogz-card">
              <a
                className="blogz-media"
                aria-label="Read: How to Choose a Finance Locker App for Your Mobile Financing Business"
                href="/blog/how-to-choose-a-finance-locker-app"
              >
                <img
                  src="/cms-media/d9fc0ce0-af4b-4733-a59f-e464d6064904.png"
                  alt="How to Choose a Finance Locker App for Your Mobile Financing Business"
                  width="679"
                  height="459"
                  loading="lazy"
                  decoding="async"
                />
                <span className="blogz-tag">
                  {"Finance Locker Software & Solutions"}
                </span>
              </a>
              <div className="blogz-body">
                <span className="blogz-date">{"Nov 2026"}</span>
                <h3 className="blogz-h">
                  {
                    "How to Choose a Finance Locker App for Your Mobile Financing Business"
                  }
                </h3>
                <p className="blogz-d">
                  {
                    "Are you selling smartphones on EMI but struggling to manage customer payments, financed devices, and overdue installments?"
                  }
                </p>
                <a
                  className="blogz-btn"
                  href="/blog/how-to-choose-a-finance-locker-app"
                >
                  {"Read More"}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 256 512"
                    width="10"
                    height="10"
                    fill="currentColor"
                  >
                    <path d="M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34z"></path>
                  </svg>
                </a>
              </div>
            </article>
              </>
            )}
          </div>
        </div>
      </section>
      <section
        id="faqs"
        className="about-faq"
        style={{ padding: "30px 0", background: "#fff" }}
      >
        <div className="container" style={{ maxWidth: "95%", margin: "auto" }}>
          <h2
            style={{
              fontSize: "30px",
              fontWeight: "900",
              color: "#0c53d8",
              textAlign: "center",
            }}
          >
            {"Frequently Asked Questions"}
          </h2>
          <div
            id="faq-container"
            className="faq-grid"
            style={{ marginTop: "30px" }}
          >
            {homeFaqs ? (
              <>
                <div className="faq-col">
                  {homeFaqs.slice(0, Math.ceil(homeFaqs.length / 2)).map((item) => (
                    <details key={item.id}>
                      <summary>{item.q}</summary>
                      <p>{item.a}</p>
                    </details>
                  ))}
                </div>
                <div className="faq-col">
                  {homeFaqs.slice(Math.ceil(homeFaqs.length / 2)).map((item) => (
                    <details key={item.id}>
                      <summary>{item.q}</summary>
                      <p>{item.a}</p>
                    </details>
                  ))}
                </div>
              </>
            ) : (
              <>
            <div className="faq-col">
              <details>
                <summary>
                  {"What is Devolyt Technologies Private Limited?"}
                </summary>
                <p>
                  {
                    "Devolyt Technologies Private Limited is an India-based software development company that specializes in custom White Label EMI Locker app development, fintech platforms, and scalable device-control systems for EMI and lending businesses."
                  }
                </p>
              </details>
              <details>
                <summary>
                  {
                    "Who is the founder of Devolyt Technologies Private Limited?"
                  }
                </summary>
                <p>
                  {
                    "Devolyt Technologies Private Limited was founded by Aditya Gupta, a fintech product expert and the Founder & CEO of the company. He leads the complete White Label EMI Locker product strategy and development."
                  }
                </p>
              </details>
              <details>
                <summary>{"Who is Aditya Gupta?"}</summary>
                <p>
                  {
                    "Aditya Gupta is the Founder & CEO of Devolyt Technologies Private Limited and Aditya CRM. He has led the development of 37+ White Label EMI Locker applications focused on EMI recovery, device security, and scalable lending operations."
                  }
                </p>
              </details>
              <details>
                <summary>{"What is a White Label EMI Locker?"}</summary>
                <p>
                  {
                    "A White Label EMI Locker is a system that allows retailers and distributors to control smartphones sold on EMI. Devices are managed using IMEI-based rules that lock or unlock the phone based on EMI payment status."
                  }
                </p>
              </details>
              <details>
                <summary>
                  {"How much does EMI Locker App Development cost?"}
                </summary>
                <p>
                  {
                    "EMI Locker app development cost depends on required features, integrations, number of panels, and business scale. Pricing is shared after requirement analysis to ensure a fully custom solution."
                  }
                </p>
              </details>
            </div>
            <div className="faq-col">
              <details>
                <summary>
                  {"How long does it take to develop an EMI Locker App?"}
                </summary>
                <p>
                  {
                    "A fully custom White Label EMI Locker ecosystem is typically developed and launched within 30–45 days, depending on integrations and business workflows."
                  }
                </p>
              </details>
              <details>
                <summary>{"Do you develop both Android and iOS apps?"}</summary>
                <p>
                  {
                    "Yes. We develop complete White Label EMI Locker solutions for Android, iOS, and Web Panels, including Distributor, Retailer, Customer apps, and a Super Admin Panel."
                  }
                </p>
              </details>
              <details>
                <summary>
                  {"How many EMI Locker apps have you developed so far?"}
                </summary>
                <p>
                  {
                    "Devolyt Technologies has successfully developed and delivered 37+ White Label EMI Locker applications for EMI, finance, retailer, and distributor networks."
                  }
                </p>
              </details>
              <details>
                <summary>
                  {
                    "What security features are included in the EMI Locker system?"
                  }
                </summary>
                <p>
                  {
                    "The system includes IMEI binding, Google Zero Touch (ZTE), reset protection, FRP lock management, encrypted APIs, and role-based access control."
                  }
                </p>
              </details>
              <details>
                <summary>
                  {
                    "Why choose Devolyt Technologies for EMI Locker development?"
                  }
                </summary>
                <p>
                  {
                    "Businesses choose Devolyt for custom EMI Locker development, proven experience, secure architecture, fast go-live timelines, and direct leadership by Founder & CEO Aditya Gupta."
                  }
                </p>
              </details>
            </div>
              </>
            )}
          </div>
        </div>
      </section>
      <section
        id="cta-consult"
        className="cta-premium"
        aria-label="White Label EMI Locker — Expert Consultation"
      >
        <div className="cta-bg" aria-hidden="true">
          <div className="glow-circle g1"></div>
          <div className="glow-circle g2"></div>
        </div>
        <div className="cta-container">
          <div className="cta-inner">
            <div className="cta-left">
              <h2 className="cta-heading">
                {"Start Your "}
                <span>{"White Label EMI Locker"}</span>
                {" Journey"}
              </h2>
              <ul className="cta-feature-list">
                <li>
                  <svg
                    className="svg-inline--fa fa-android fa-w-14"
                    aria-hidden="true"
                    focusable="false"
                    data-prefix="fab"
                    data-icon="android"
                    role="img"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 448 512"
                  >
                    <path
                      fill="currentColor"
                      d="M89.6 204.5v115.8c0 15.4-12.1 27.7-27.5 27.7-15.3 0-30.1-12.4-30.1-27.7V204.5c0-15.1 14.8-27.5 30.1-27.5 15.1 0 27.5 12.4 27.5 27.5zm10.8 157c0 16.4 13.2 29.6 29.6 29.6h19.9l.3 61.1c0 36.9 55.2 36.6 55.2 0v-61.1h37.2v61.1c0 36.7 55.5 36.8 55.5 0v-61.1h20.2c16.2 0 29.4-13.2 29.4-29.6V182.1H100.4v179.4zm248-189.1H99.3c0-42.8 25.6-80 63.6-99.4l-19.1-35.3c-2.8-4.9 4.3-8 6.7-3.8l19.4 35.6c34.9-15.5 75-14.7 108.3 0L297.5 34c2.5-4.3 9.5-1.1 6.7 3.8L285.1 73c37.7 19.4 63.3 56.6 63.3 99.4zm-170.7-55.5c0-5.7-4.6-10.5-10.5-10.5-5.7 0-10.2 4.8-10.2 10.5s4.6 10.5 10.2 10.5c5.9 0 10.5-4.8 10.5-10.5zm113.4 0c0-5.7-4.6-10.5-10.2-10.5-5.9 0-10.5 4.8-10.5 10.5s4.6 10.5 10.5 10.5c5.6 0 10.2-4.8 10.2-10.5zm94.8 60.1c-15.1 0-27.5 12.1-27.5 27.5v115.8c0 15.4 12.4 27.7 27.5 27.7 15.4 0 30.1-12.4 30.1-27.7V204.5c0-15.4-14.8-27.5-30.1-27.5z"
                    ></path>
                  </svg>
                  {"Customer Android App Development"}
                </li>
                <li>
                  <svg
                    className="svg-inline--fa fa-apple fa-w-12"
                    aria-hidden="true"
                    focusable="false"
                    data-prefix="fab"
                    data-icon="apple"
                    role="img"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 384 512"
                  >
                    <path
                      fill="currentColor"
                      d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"
                    ></path>
                  </svg>
                  {"Customer iOS App Development"}
                </li>
                <li>
                  <svg
                    className="svg-inline--fa fa-android fa-w-14"
                    aria-hidden="true"
                    focusable="false"
                    data-prefix="fab"
                    data-icon="android"
                    role="img"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 448 512"
                  >
                    <path
                      fill="currentColor"
                      d="M89.6 204.5v115.8c0 15.4-12.1 27.7-27.5 27.7-15.3 0-30.1-12.4-30.1-27.7V204.5c0-15.1 14.8-27.5 30.1-27.5 15.1 0 27.5 12.4 27.5 27.5zm10.8 157c0 16.4 13.2 29.6 29.6 29.6h19.9l.3 61.1c0 36.9 55.2 36.6 55.2 0v-61.1h37.2v61.1c0 36.7 55.5 36.8 55.5 0v-61.1h20.2c16.2 0 29.4-13.2 29.4-29.6V182.1H100.4v179.4zm248-189.1H99.3c0-42.8 25.6-80 63.6-99.4l-19.1-35.3c-2.8-4.9 4.3-8 6.7-3.8l19.4 35.6c34.9-15.5 75-14.7 108.3 0L297.5 34c2.5-4.3 9.5-1.1 6.7 3.8L285.1 73c37.7 19.4 63.3 56.6 63.3 99.4zm-170.7-55.5c0-5.7-4.6-10.5-10.5-10.5-5.7 0-10.2 4.8-10.2 10.5s4.6 10.5 10.2 10.5c5.9 0 10.5-4.8 10.5-10.5zm113.4 0c0-5.7-4.6-10.5-10.2-10.5-5.9 0-10.5 4.8-10.5 10.5s4.6 10.5 10.5 10.5c5.6 0 10.2-4.8 10.2-10.5zm94.8 60.1c-15.1 0-27.5 12.1-27.5 27.5v115.8c0 15.4 12.4 27.7 27.5 27.7 15.4 0 30.1-12.4 30.1-27.7V204.5c0-15.4-14.8-27.5-30.1-27.5z"
                    ></path>
                  </svg>
                  {"Retailer Android App Development"}
                </li>
                <li>
                  <svg
                    className="svg-inline--fa fa-apple fa-w-12"
                    aria-hidden="true"
                    focusable="false"
                    data-prefix="fab"
                    data-icon="apple"
                    role="img"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 384 512"
                  >
                    <path
                      fill="currentColor"
                      d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"
                    ></path>
                  </svg>
                  {"Retailer iOS App Development"}
                </li>
                <li>
                  <svg
                    className="svg-inline--fa fa-android fa-w-14"
                    aria-hidden="true"
                    focusable="false"
                    data-prefix="fab"
                    data-icon="android"
                    role="img"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 448 512"
                  >
                    <path
                      fill="currentColor"
                      d="M89.6 204.5v115.8c0 15.4-12.1 27.7-27.5 27.7-15.3 0-30.1-12.4-30.1-27.7V204.5c0-15.1 14.8-27.5 30.1-27.5 15.1 0 27.5 12.4 27.5 27.5zm10.8 157c0 16.4 13.2 29.6 29.6 29.6h19.9l.3 61.1c0 36.9 55.2 36.6 55.2 0v-61.1h37.2v61.1c0 36.7 55.5 36.8 55.5 0v-61.1h20.2c16.2 0 29.4-13.2 29.4-29.6V182.1H100.4v179.4zm248-189.1H99.3c0-42.8 25.6-80 63.6-99.4l-19.1-35.3c-2.8-4.9 4.3-8 6.7-3.8l19.4 35.6c34.9-15.5 75-14.7 108.3 0L297.5 34c2.5-4.3 9.5-1.1 6.7 3.8L285.1 73c37.7 19.4 63.3 56.6 63.3 99.4zm-170.7-55.5c0-5.7-4.6-10.5-10.5-10.5-5.7 0-10.2 4.8-10.2 10.5s4.6 10.5 10.2 10.5c5.9 0 10.5-4.8 10.5-10.5zm113.4 0c0-5.7-4.6-10.5-10.2-10.5-5.9 0-10.5 4.8-10.5 10.5s4.6 10.5 10.5 10.5c5.6 0 10.2-4.8 10.2-10.5zm94.8 60.1c-15.1 0-27.5 12.1-27.5 27.5v115.8c0 15.4 12.4 27.7 27.5 27.7 15.4 0 30.1-12.4 30.1-27.7V204.5c0-15.4-14.8-27.5-30.1-27.5z"
                    ></path>
                  </svg>
                  {"Distributor Android App Development"}
                </li>
                <li>
                  <svg
                    className="svg-inline--fa fa-apple fa-w-12"
                    aria-hidden="true"
                    focusable="false"
                    data-prefix="fab"
                    data-icon="apple"
                    role="img"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 384 512"
                  >
                    <path
                      fill="currentColor"
                      d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"
                    ></path>
                  </svg>
                  {"Distributor iOS App Development"}
                </li>
                <li>
                  <svg
                    className="svg-inline--fa fa-desktop fa-w-18"
                    aria-hidden="true"
                    focusable="false"
                    data-prefix="fas"
                    data-icon="desktop"
                    role="img"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 576 512"
                  >
                    <path
                      fill="currentColor"
                      d="M528 0H48C21.5 0 0 21.5 0 48v320c0 26.5 21.5 48 48 48h192l-16 48h-72c-13.3 0-24 10.7-24 24s10.7 24 24 24h272c13.3 0 24-10.7 24-24s-10.7-24-24-24h-72l-16-48h192c26.5 0 48-21.5 48-48V48c0-26.5-21.5-48-48-48zm-16 352H64V64h448v288z"
                    ></path>
                  </svg>
                  {"Distributor Web-Panel Development"}
                </li>
                <li>
                  <svg
                    className="svg-inline--fa fa-desktop fa-w-18"
                    aria-hidden="true"
                    focusable="false"
                    data-prefix="fas"
                    data-icon="desktop"
                    role="img"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 576 512"
                  >
                    <path
                      fill="currentColor"
                      d="M528 0H48C21.5 0 0 21.5 0 48v320c0 26.5 21.5 48 48 48h192l-16 48h-72c-13.3 0-24 10.7-24 24s10.7 24 24 24h272c13.3 0 24-10.7 24-24s-10.7-24-24-24h-72l-16-48h192c26.5 0 48-21.5 48-48V48c0-26.5-21.5-48-48-48zm-16 352H64V64h448v288z"
                    ></path>
                  </svg>
                  {"Retailer Web-Panel Development"}
                </li>
                <li>
                  <svg
                    className="svg-inline--fa fa-globe fa-w-16"
                    aria-hidden="true"
                    focusable="false"
                    data-prefix="fas"
                    data-icon="globe"
                    role="img"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 496 512"
                  >
                    <path
                      fill="currentColor"
                      d="M336.5 160C322 70.7 287.8 8 248 8s-74 62.7-88.5 152h177zM152 256c0 22.2 1.2 43.5 3.3 64h185.3c2.1-20.5 3.3-41.8 3.3-64s-1.2-43.5-3.3-64H155.3c-2.1 20.5-3.3 41.8-3.3 64zm324.7-96c-28.6-67.9-86.5-120.4-158-141.6 24.4 33.8 41.2 84.7 50 141.6h108zM177.2 18.4C105.8 39.6 47.8 92.1 19.3 160h108c8.7-56.9 25.5-107.8 49.9-141.6zM487.4 192H372.7c2.1 21 3.3 42.5 3.3 64s-1.2 43-3.3 64h114.6c5.5-20.5 8.6-41.8 8.6-64s-3.1-43.5-8.5-64zM120 256c0-21.5 1.2-43 3.3-64H8.6C3.2 212.5 0 233.8 0 256s3.2 43.5 8.6 64h114.6c-2-21-3.2-42.5-3.2-64zm39.5 96c14.5 89.3 48.7 152 88.5 152s74-62.7 88.5-152h-177zm159.3 141.6c71.4-21.2 129.4-73.7 158-141.6h-108c-8.8 56.9-25.6 107.8-50 141.6zM19.3 352c28.6 67.9 86.5 120.4 158 141.6-24.4-33.8-41.2-84.7-50-141.6h-108z"
                    ></path>
                  </svg>
                  {"Premium Website Development"}
                </li>
                <li>
                  <svg
                    className="svg-inline--fa fa-crown fa-w-20"
                    aria-hidden="true"
                    focusable="false"
                    data-prefix="fas"
                    data-icon="crown"
                    role="img"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 640 512"
                  >
                    <path
                      fill="currentColor"
                      d="M528 448H112c-8.8 0-16 7.2-16 16v32c0 8.8 7.2 16 16 16h416c8.8 0 16-7.2 16-16v-32c0-8.8-7.2-16-16-16zm64-320c-26.5 0-48 21.5-48 48 0 7.1 1.6 13.7 4.4 19.8L476 239.2c-15.4 9.2-35.3 4-44.2-11.6L350.3 85C361 76.2 368 63 368 48c0-26.5-21.5-48-48-48s-48 21.5-48 48c0 15 7 28.2 17.7 37l-81.5 142.6c-8.9 15.6-28.9 20.8-44.2 11.6l-72.3-43.4c2.7-6 4.4-12.7 4.4-19.8 0-26.5-21.5-48-48-48S0 149.5 0 176s21.5 48 48 48c2.6 0 5.2-.4 7.7-.8L128 416h384l72.3-192.8c2.5.4 5.1.8 7.7.8 26.5 0 48-21.5 48-48s-21.5-48-48-48z"
                    ></path>
                  </svg>
                  {"Super Admin Panel Development"}
                </li>
              </ul>
            </div>
            <div className="cta-right">
              <div className="cta-glass">
                <div className="cta-icon">
                  <svg
                    className="svg-inline--fa fa-headset fa-w-16"
                    aria-hidden="true"
                    focusable="false"
                    data-prefix="fas"
                    data-icon="headset"
                    role="img"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 512 512"
                  >
                    <path
                      fill="currentColor"
                      d="M192 208c0-17.67-14.33-32-32-32h-16c-35.35 0-64 28.65-64 64v48c0 35.35 28.65 64 64 64h16c17.67 0 32-14.33 32-32V208zm176 144c35.35 0 64-28.65 64-64v-48c0-35.35-28.65-64-64-64h-16c-17.67 0-32 14.33-32 32v112c0 17.67 14.33 32 32 32h16zM256 0C113.18 0 4.58 118.83 0 256v16c0 8.84 7.16 16 16 16h16c8.84 0 16-7.16 16-16v-16c0-114.69 93.31-208 208-208s208 93.31 208 208h-.12c.08 2.43.12 165.72.12 165.72 0 23.35-18.93 42.28-42.28 42.28H320c0-26.51-21.49-48-48-48h-32c-26.51 0-48 21.49-48 48s21.49 48 48 48h181.72c49.86 0 90.28-40.42 90.28-90.28V256C507.42 118.83 398.82 0 256 0z"
                    ></path>
                  </svg>
                </div>
                <h3>{"Contact Our Team"}</h3>
                <p>
                  {
                    "Need help or have questions about your EMI Locker App? Connect with us instantly — our team is ready to assist you."
                  }
                </p>
                <div className="cta-buttons">
                  <a href="tel:+918882653043" className="cta-btn call-btn">
                    <svg
                      className="svg-inline--fa fa-phone-alt fa-w-16"
                      aria-hidden="true"
                      focusable="false"
                      data-prefix="fas"
                      data-icon="phone-alt"
                      role="img"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 512 512"
                    >
                      <path
                        fill="currentColor"
                        d="M497.39 361.8l-112-48a24 24 0 0 0-28 6.9l-49.6 60.6A370.66 370.66 0 0 1 130.6 204.11l60.6-49.6a23.94 23.94 0 0 0 6.9-28l-48-112A24.16 24.16 0 0 0 122.6.61l-104 24A24 24 0 0 0 0 48c0 256.5 207.9 464 464 464a24 24 0 0 0 23.4-18.6l24-104a24.29 24.29 0 0 0-14.01-27.6z"
                      ></path>
                    </svg>
                    {"Call: +91 8882653043"}
                  </a>
                  <a
                    href="https://wa.me/918882653043"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta-btn whatsapp-btn"
                  >
                    <svg
                      className="svg-inline--fa fa-whatsapp fa-w-14"
                      aria-hidden="true"
                      focusable="false"
                      data-prefix="fab"
                      data-icon="whatsapp"
                      role="img"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 448 512"
                    >
                      <path
                        fill="currentColor"
                        d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"
                      ></path>
                    </svg>
                    {"Chat on WhatsApp"}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
