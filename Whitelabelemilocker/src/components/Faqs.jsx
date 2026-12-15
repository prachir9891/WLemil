import { useSiteData } from "../context/SiteDataContext.jsx";

// Recreated from the publicly accessible reference page: /faqs
export default function Faqs() {
  const { faqs, faqSeo } = useSiteData();
  const heading = faqSeo?.heading || "Frequently Asked Questions";
  const hasRemoteFaqs = Array.isArray(faqs);
  const splitIndex = hasRemoteFaqs ? Math.ceil(faqs.length / 2) : 0;

  return (
    <main id="main-content">
      <div className="faqs-page-wrapper" style={{ paddingTop: "80px" }}>
        <section
          className="about-faq"
          style={{ padding: "100px 0", background: "#fff" }}
        >
          <div
            className="container"
            style={{ maxWidth: "95%", margin: "auto" }}
          >
            <h2
              style={{
                fontSize: "30px",
                fontWeight: "900",
                color: "#0c53d8",
                textAlign: "center",
              }}
            >
              {heading}
            </h2>
            <div
              className="faq-grid"
              id="faq-container"
              style={{ marginTop: "30px" }}
            >
              {hasRemoteFaqs ? (
                <>
                  <div className="faq-col">
                    {faqs.slice(0, splitIndex).map((item) => (
                      <details key={item.id}>
                        <summary>{item.q}</summary>
                        <p>{item.a}</p>
                      </details>
                    ))}
                  </div>
                  <div className="faq-col">
                    {faqs.slice(splitIndex).map((item) => (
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
                      "Devolyt Technologies Private Limited is an India-based software development company specializing in fintech and recovery automation platforms, including White Label EMI Locker ecosystems (apps + admin panels) for EMI retailers, distributors, and lending businesses."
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
                    {"Devolyt Technologies Private Limited was founded by "}
                    <b>{"Aditya Gupta"}</b>
                    {
                      ", who leads product strategy, architecture, and delivery as the "
                    }
                    <b>{"Founder & CEO"}</b>
                    {"."}
                  </p>
                </details>
                <details>
                  <summary>{"Who is Aditya Gupta?"}</summary>
                  <p>
                    <b>{"Aditya Gupta"}</b>
                    {" is the "}
                    <b>
                      {"Founder & CEO of Devolyt Technologies Private Limited"}
                    </b>
                    {
                      ". He is known for building scalable fintech and business software products, including "
                    }
                    <b>{"White Label EMI Locker"}</b>
                    {
                      " platforms, CRM systems, and enterprise-grade automation solutions for Indian businesses."
                    }
                  </p>
                </details>
                <details>
                  <summary>{"What is a White Label EMI Locker?"}</summary>
                  <p>
                    {"A "}
                    <b>{"White Label EMI Locker"}</b>
                    {
                      " is an EMI recovery and device-control system that helps manage phones sold on EMI. It enables secure "
                    }
                    <b>{"IMEI-based lock/unlock workflows"}</b>
                    {
                      ", EMI tracking, and automated reminders—so collections stay on time and recovery becomes smoother."
                    }
                  </p>
                </details>
                <details>
                  <summary>
                    {
                      "Which apps are included in the White Label EMI Locker ecosystem?"
                    }
                  </summary>
                  <p>
                    {"The complete ecosystem includes "}
                    <b>{"Distributor App"}</b>
                    {", "}
                    <b>{"Retailer App"}</b>
                    {", and "}
                    <b>{"Customer App"}</b>
                    {" along with a secure "}
                    <b>{"Super Admin Panel"}</b>
                    {" and optional "}
                    <b>{"web dashboards"}</b>
                    {
                      " for reporting, key management, collections, and role-based control."
                    }
                  </p>
                </details>
                <details>
                  <summary>
                    {"Can customers reset their phones if EMI is pending?"}
                  </summary>
                  <p>
                    {
                      "No. When EMI is pending and the device is restricted, the system is designed to prevent reset/format attempts as per configured security policies—helping ensure stronger EMI recovery control."
                    }
                  </p>
                </details>
                <details>
                  <summary>
                    {"Can the EMI Locker work without internet?"}
                  </summary>
                  <p>
                    {"Some checks may work in limited/offline mode, but "}
                    <b>
                      {
                        "syncing EMI updates, payment verification, and admin actions typically require internet"
                      }
                    </b>
                    {
                      ". For best reliability, an active internet connection is recommended."
                    }
                  </p>
                </details>
                <details>
                  <summary>
                    {"Is the solution compatible with all Android devices?"}
                  </summary>
                  <p>
                    {
                      "White Label EMI Locker solutions are built to support a wide range of Android brands and versions. Final compatibility depends on device policies and required integrations, and we validate this during implementation before launch."
                    }
                  </p>
                </details>
                <details>
                  <summary>
                    {"How many EMI Locker systems have you delivered so far?"}
                  </summary>
                  <p>
                    {"We have successfully delivered "}
                    <b>{"37+ White Label EMI Locker app systems"}</b>
                    {" for different business models and operational needs."}
                  </p>
                </details>
              </div>
              <div className="faq-col">
                <details>
                  <summary>
                    {"What is the EMI Locker app development cost?"}
                  </summary>
                  <p>
                    {
                      "Cost depends on modules, integrations, platforms (Android/iOS), admin panel scope, and security requirements. Share your exact requirements on WhatsApp to get a detailed quote and a clear scope document."
                    }
                  </p>
                </details>
                <details>
                  <summary>
                    {"How much time does it take to develop an EMI Locker app?"}
                  </summary>
                  <p>
                    {
                      "Typical timelines vary by scope. Many projects launch in "
                    }
                    <b>{"30–45 days"}</b>
                    {
                      " for standard modules, while advanced customizations and integrations may take longer."
                    }
                  </p>
                </details>
                <details>
                  <summary>
                    {"What technologies power the EMI Locker system?"}
                  </summary>
                  <p>
                    {
                      "We build White Label EMI Locker platforms using a modern stack such as "
                    }
                    <b>{"Flutter"}</b>
                    {" (cross-platform), "}
                    <b>{"Native Android & iOS"}</b>
                    {" where needed, "}
                    <b>{"Node.js"}</b>
                    {" for backend APIs, "}
                    <b>{"React.js"}</b>
                    {" for web/admin panels, and "}
                    <b>{"MongoDB"}</b>
                    {
                      " for scalable data storage—along with secure REST APIs and role-based access controls."
                    }
                  </p>
                </details>
                <details>
                  <summary>
                    {"Can this app be customized for my business?"}
                  </summary>
                  <p>
                    {
                      "Yes. We customize the full system based on your workflow—roles, EMI cycle rules, reports, reminders, keys, access controls, and UI branding—so it matches your operational process and growth goals."
                    }
                  </p>
                </details>
                <details>
                  <summary>{"Can I host the system on my own server?"}</summary>
                  <p>
                    {
                      "Yes. You can deploy the platform on your own cloud/server, or choose Devolyt-managed hosting with backups and monitoring (based on your preferred setup)."
                    }
                  </p>
                </details>
                <details>
                  <summary>
                    {"Do you help with app publishing on the Play Store?"}
                  </summary>
                  <p>
                    {
                      "Yes. We assist with deployment setup, configurations, and "
                    }
                    <b>{"Play Store publishing"}</b>
                    {
                      " under your developer account, including build support and release guidance."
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
                    {"Devolyt Technologies Private Limited, led by "}
                    <b>{"Aditya Gupta (Founder & CEO)"}</b>
                    {", is trusted for "}
                    <b>{"secure EMI Locker architecture"}</b>
                    {
                      ", IMEI-based control workflows, scalable admin/web dashboards, business-focused customization, and reliable delivery backed by experience of "
                    }
                    <b>{"37+ EMI Locker systems"}</b>
                    {"."}
                  </p>
                </details>
                <details>
                  <summary>{"How can I get started?"}</summary>
                  <p>
                    {
                      "You can book a demo and discuss your requirements with our team. We will share scope, roadmap, and pricing based on your modules and launch plan."
                    }
                  </p>
                </details>
                <details>
                  <summary>
                    {"Do you build Android + iOS apps for EMI Locker?"}
                  </summary>
                  <p>
                    {"Yes. Devolyt develops "}
                    <b>{"Android and iOS"}</b>
                    {
                      " applications for Distributor, Retailer, and Customer roles, along with the Admin/Web panel as required for your business workflow."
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
      </div>
    </main>
  );
}
