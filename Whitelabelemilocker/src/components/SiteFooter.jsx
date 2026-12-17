import { useSiteData } from "../context/SiteDataContext.jsx";

export default function SiteFooter() {
  const { headerMenu, footerMenu, settings } = useSiteData();
  const whatsappNumber = String(settings.whatsapp || "918882653043").replace(/[^\d]/g, "") || "918882653043";
  const footerLinks = footerMenu
    ? footerMenu
    : [
        { id: "fp-1", name: "Privacy Policy", url: "/privacy-policy" },
        { id: "fp-2", name: "Terms & Conditions", url: "/terms-and-conditions" },
      ];

  return (
    <>
      <div className="phonefooter">
        <ul>
          <li>
            <a href="/">
              <img
                src="/assets/home-icon.webp"
                alt="Home"
                width="24"
                height="24"
                loading="lazy"
                decoding="async"
              />
              <p style={{ fontSize: "10px" }}>{"Home"}</p>
            </a>
          </li>
          <li>
            <a href="/white-label-emi-locker">
              <img
                src="/assets/it-service-icon.webp"
                alt="IT Services"
                width="24"
                height="24"
                loading="lazy"
                decoding="async"
              />
              <p style={{ fontSize: "10px" }}>{"EMI Locker"}</p>
            </a>
          </li>
          <li>
            <a href="/pricing">
              <img
                src="/assets/Solution-icon.webp"
                alt="Pricing"
                width="24"
                height="24"
                loading="lazy"
                decoding="async"
              />
              <p style={{ fontSize: "10px" }}>{"Pricing"}</p>
            </a>
          </li>
          <li>
            <a href="/about-us">
              <img
                src="/assets/about-icon.webp"
                alt="About Us"
                width="24"
                height="24"
                loading="lazy"
                decoding="async"
              />
              <p style={{ fontSize: "10px" }}>{"About Us "}</p>
            </a>
          </li>
          <li>
            <a
              role="button"
              tabIndex={0}
              aria-controls="aboutoption"
              aria-label="Open contact form"
            >
              <img
                src="/assets/contact-icon.webp"
                alt="Contact"
                width="24"
                height="24"
                loading="lazy"
                decoding="async"
              />
              <p style={{ fontSize: "10px" }}>{"Contact "}</p>
            </a>
          </li>
          <li>
            <a
              role="button"
              tabIndex={0}
              aria-controls="moreoption"
              aria-label="Open navigation menu"
            >
              <img
                src="/assets/more-icon.webp"
                alt="More"
                width="24"
                height="24"
                loading="lazy"
                decoding="async"
              />
              <p style={{ fontSize: "10px" }}>{"More "}</p>
            </a>
          </li>
        </ul>
      </div>
      <div
        className="offcanvas offcanvas-start premium-mobile-menu "
        tabIndex="-1"
        id="moreoption"
        role="dialog"
        aria-label="Navigation menu"
        style={{ visibility: "hidden" }}
      >
        <div className="offcanvas-header premium-menu-header">
          <h5 className="offcanvas-title" id="morelinkLabel"></h5>
          <button
            type="button"
            className="premium-close-btn"
            aria-label="Close"
          >
            <svg
              className="svg-inline--fa fa-times fa-w-11"
              aria-hidden="true"
              focusable="false"
              data-prefix="fas"
              data-icon="times"
              role="img"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 352 512"
            >
              <path
                fill="currentColor"
                d="M242.72 256l100.07-100.07c12.28-12.28 12.28-32.19 0-44.48l-22.24-22.24c-12.28-12.28-32.19-12.28-44.48 0L176 189.28 75.93 89.21c-12.28-12.28-32.19-12.28-44.48 0L9.21 111.45c-12.28 12.28-12.28 32.19 0 44.48L109.28 256 9.21 356.07c-12.28 12.28-12.28 32.19 0 44.48l22.24 22.24c12.28 12.28 32.2 12.28 44.48 0L176 322.72l100.07 100.07c12.28 12.28 32.2 12.28 44.48 0l22.24-22.24c12.28-12.28 12.28-32.19 0-44.48L242.72 256z"
              ></path>
            </svg>
          </button>
        </div>
        <div className="offcanvas-body premium-menu-body">
          <div className="profile-box text-center">
            <img
              src="/assets/Aditya-Gupta-Noida-photo.webp"
              alt="Aditya CRM"
              width="96"
              height="96"
              loading="lazy"
              decoding="async"
            />
            <h5>{"Aditya Gupta - Founder & CEO"}</h5>
          </div>
          <div
            className="collapse navbar-collapse show phoneurlbox"
            id="mobileNavigationContent"
          >
            {headerMenu ? (
              [...new Set(headerMenu.map((item) => item.parent || "Main Menu"))].map((group) => (
                <div key={group}>
                  <div className="phone-menu-category">{group}</div>
                  <ul className="navbar-nav me-auto mb-3 mb-lg-0">
                    {headerMenu.filter((item) => (item.parent || "Main Menu") === group).map((item) => (
                      <li className="nav-item" key={item.id}>
                        <a className="nav-link" href={item.url}><span>{item.name}</span></a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))
            ) : (
              <>
            <div className="phone-menu-category">{"Main Menu"}</div>
            <ul className="navbar-nav me-auto mb-3 mb-lg-0">
              <li className="nav-item">
                <a className="nav-link" href="/">
                  <div>
                    <span>{"Home"}</span>
                  </div>
                  <svg
                    className="svg-inline--fa fa-angle-right fa-w-8 arrow-fa"
                    aria-hidden="true"
                    viewBox="0 0 256 512"
                  >
                    <path
                      fill="currentColor"
                      d="M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34z"
                    ></path>
                  </svg>
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/white-label-emi-locker">
                  <div>
                    <span>{"White Label EMI Locker"}</span>
                  </div>
                  <svg
                    className="svg-inline--fa fa-angle-right fa-w-8 arrow-fa"
                    aria-hidden="true"
                    viewBox="0 0 256 512"
                  >
                    <path
                      fill="currentColor"
                      d="M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34z"
                    ></path>
                  </svg>
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/pricing">
                  <div>
                    <span>{"Pricing"}</span>
                  </div>
                  <svg
                    className="svg-inline--fa fa-angle-right fa-w-8 arrow-fa"
                    aria-hidden="true"
                    viewBox="0 0 256 512"
                  >
                    <path
                      fill="currentColor"
                      d="M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34z"
                    ></path>
                  </svg>
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/faqs">
                  <div>
                    <span>{"FAQs"}</span>
                  </div>
                  <svg
                    className="svg-inline--fa fa-angle-right fa-w-8 arrow-fa"
                    aria-hidden="true"
                    viewBox="0 0 256 512"
                  >
                    <path
                      fill="currentColor"
                      d="M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34z"
                    ></path>
                  </svg>
                </a>
              </li>
            </ul>
            <div className="phone-menu-category">{"Company"}</div>
            <ul className="navbar-nav me-auto mb-3 mb-lg-0">
              <li className="nav-item">
                <a className="nav-link" href="/about-us">
                  <div>
                    <span>{"About Us"}</span>
                  </div>
                  <svg
                    className="svg-inline--fa fa-angle-right fa-w-8 arrow-fa"
                    aria-hidden="true"
                    viewBox="0 0 256 512"
                  >
                    <path
                      fill="currentColor"
                      d="M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34z"
                    ></path>
                  </svg>
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/mission-vision">
                  <div>
                    <span>{"Mission & Vision"}</span>
                  </div>
                  <svg
                    className="svg-inline--fa fa-angle-right fa-w-8 arrow-fa"
                    aria-hidden="true"
                    viewBox="0 0 256 512"
                  >
                    <path
                      fill="currentColor"
                      d="M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34z"
                    ></path>
                  </svg>
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/why-choose-us">
                  <div>
                    <span>{"Why Choose Us"}</span>
                  </div>
                  <svg
                    className="svg-inline--fa fa-angle-right fa-w-8 arrow-fa"
                    aria-hidden="true"
                    viewBox="0 0 256 512"
                  >
                    <path
                      fill="currentColor"
                      d="M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34z"
                    ></path>
                  </svg>
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/contact-us">
                  <div>
                    <span>{"Contact Us"}</span>
                  </div>
                  <svg
                    className="svg-inline--fa fa-angle-right fa-w-8 arrow-fa"
                    aria-hidden="true"
                    viewBox="0 0 256 512"
                  >
                    <path
                      fill="currentColor"
                      d="M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34z"
                    ></path>
                  </svg>
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/premium-clients">
                  <div>
                    <span>{"Premium Clients"}</span>
                  </div>
                  <svg
                    className="svg-inline--fa fa-angle-right fa-w-8 arrow-fa"
                    aria-hidden="true"
                    viewBox="0 0 256 512"
                  >
                    <path
                      fill="currentColor"
                      d="M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34z"
                    ></path>
                  </svg>
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/business-case-studies">
                  <div>
                    <span>{"Business Case Studies"}</span>
                  </div>
                  <svg
                    className="svg-inline--fa fa-angle-right fa-w-8 arrow-fa"
                    aria-hidden="true"
                    viewBox="0 0 256 512"
                  >
                    <path
                      fill="currentColor"
                      d="M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34z"
                    ></path>
                  </svg>
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/blog">
                  <div>
                    <span>{"Blog"}</span>
                  </div>
                  <svg
                    className="svg-inline--fa fa-angle-right fa-w-8 arrow-fa"
                    aria-hidden="true"
                    viewBox="0 0 256 512"
                  >
                    <path
                      fill="currentColor"
                      d="M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34z"
                    ></path>
                  </svg>
                </a>
              </li>
            </ul>
            <div className="phone-menu-category">{"Our Policy"}</div>
            <ul className="navbar-nav me-auto mb-3 mb-lg-0">
              <li className="nav-item">
                <a className="nav-link" href="/disclaimer">
                  <div>
                    <span>{"Disclaimer"}</span>
                  </div>
                  <svg
                    className="svg-inline--fa fa-angle-right fa-w-8 arrow-fa"
                    aria-hidden="true"
                    viewBox="0 0 256 512"
                  >
                    <path
                      fill="currentColor"
                      d="M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34z"
                    ></path>
                  </svg>
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/terms-and-conditions">
                  <div>
                    <span>{"Terms of Service (ToS)"}</span>
                  </div>
                  <svg
                    className="svg-inline--fa fa-angle-right fa-w-8 arrow-fa"
                    aria-hidden="true"
                    viewBox="0 0 256 512"
                  >
                    <path
                      fill="currentColor"
                      d="M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34z"
                    ></path>
                  </svg>
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/acceptable-use-policy">
                  <div>
                    <span>{"Acceptable Use Policy (AUP)"}</span>
                  </div>
                  <svg
                    className="svg-inline--fa fa-angle-right fa-w-8 arrow-fa"
                    aria-hidden="true"
                    viewBox="0 0 256 512"
                  >
                    <path
                      fill="currentColor"
                      d="M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34z"
                    ></path>
                  </svg>
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/terms-and-conditions">
                  <div>
                    <span>{"Intellectual Property Rights"}</span>
                  </div>
                  <svg
                    className="svg-inline--fa fa-angle-right fa-w-8 arrow-fa"
                    aria-hidden="true"
                    viewBox="0 0 256 512"
                  >
                    <path
                      fill="currentColor"
                      d="M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34z"
                    ></path>
                  </svg>
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/privacy-policy">
                  <div>
                    <span>{"Privacy Policy"}</span>
                  </div>
                  <svg
                    className="svg-inline--fa fa-angle-right fa-w-8 arrow-fa"
                    aria-hidden="true"
                    viewBox="0 0 256 512"
                  >
                    <path
                      fill="currentColor"
                      d="M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34z"
                    ></path>
                  </svg>
                </a>
              </li>
            </ul>
              </>
            )}
          </div>
          <div className="copyrightfooter">
            <span>{"Copyright © 2026 Devolyt Technologies"}</span>
          </div>
        </div>
      </div>
      <div
        className="offcanvas offcanvas-start "
        tabIndex="-1"
        id="aboutoption"
        role="dialog"
        aria-label="Contact Us"
        style={{ visibility: "hidden" }}
      >
        <div className="offcanvas-header">
          <h5 className="offcanvas-title" id="morelinkLabel"></h5>
          <button
            type="button"
            className="btn-close text-reset"
            aria-label="Close"
          ></button>
        </div>
        <div className="offcanvas-body">
          <h2>{"Contact Us"}</h2>
          <div
            className="collapse navbar-collapse show phoneurlbox"
            id="navbarSupportedContent"
            style={{ paddingTop: "20px" }}
          >
            <form id="contactForm" className="mb-5">
              <div className="mb-2">
                <div className="position-relative d-flex align-items-center bg-input-box">
                  <svg
                    className="svg-inline--fa fa-user fa-w-14 contact-icons"
                    aria-hidden="true"
                    viewBox="0 0 448 512"
                  >
                    <path
                      fill="currentColor"
                      d="M224 256c70.7 0 128-57.3 128-128S294.7 0 224 0 96 57.3 96 128s57.3 128 128 128zm89.6 32h-16.7c-22.2 10.2-46.9 16-72.9 16s-50.6-5.8-72.9-16h-16.7C60.2 288 0 348.2 0 422.4V464c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48v-41.6c0-74.2-60.2-134.4-134.4-134.4z"
                    ></path>
                  </svg>
                  <input
                    type="text"
                    className="form-control"
                    name="name"
                    placeholder="Enter name"
                    required
                  />
                </div>
              </div>
              <div className="mb-2">
                <div className="position-relative d-flex align-items-center bg-input-box">
                  <svg
                    className="svg-inline--fa fa-phone-alt fa-w-16 contact-icons"
                    aria-hidden="true"
                    viewBox="0 0 512 512"
                  >
                    <path
                      fill="currentColor"
                      d="M497.39 361.8l-112-48a24 24 0 0 0-28 6.9l-49.6 60.6A370.66 370.66 0 0 1 130.6 204.11l60.6-49.6a23.94 23.94 0 0 0 6.9-28l-48-112A24.16 24.16 0 0 0 122.6.61l-104 24A24 24 0 0 0 0 48c0 256.5 207.9 464 464 464a24 24 0 0 0 23.4-18.6l24-104a24.29 24.29 0 0 0-14.01-27.6z"
                    ></path>
                  </svg>
                  <input
                    type="text"
                    className="form-control"
                    name="number"
                    placeholder="Enter Number"
                    required
                  />
                </div>
              </div>
              <div className="mb-2">
                <div className="position-relative d-flex align-items-center bg-input-box">
                  <svg
                    className="svg-inline--fa fa-envelope fa-w-16 contact-icons"
                    aria-hidden="true"
                    viewBox="0 0 512 512"
                  >
                    <path
                      fill="currentColor"
                      d="M502.3 190.8c3.9-3.1 9.7-.2 9.7 4.7V400c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V195.6c0-5 5.7-7.8 9.7-4.7 22.4 17.4 52.1 39.5 154.1 113.6 21.1 15.4 56.7 47.8 92.2 47.6 35.7.3 72-32.8 92.3-47.6 102-74.1 131.6-96.3 154-113.7zM256 320c23.2.4 56.6-29.2 73.4-41.4 132.7-96.3 142.8-104.7 173.4-128.7 5.8-4.5 9.2-11.5 9.2-18.9v-19c0-26.5-21.5-48-48-48H48C21.5 64 0 85.5 0 112v19c0 7.4 3.4 14.3 9.2 18.9 30.6 23.9 40.7 32.4 173.4 128.7 16.8 12.2 50.2 41.8 73.4 41.4z"
                    ></path>
                  </svg>
                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    placeholder="Enter Email"
                    required
                  />
                </div>
              </div>
              <div className="mb-2">
                <select className="form-select" name="requirement" required>
                  <option value="">{"Select Requirement"}</option>
                  <option>{"All in one Sales CRM"}</option>
                  <option>{"Property Sales"}</option>
                  <option>{"Collage & School Sales CRM"}</option>
                  <option>{"Hospital Management CRM"}</option>
                  <option>{"Ed-Tech Management CRM"}</option>
                  <option>{"HRMS ERP"}</option>
                  <option>{"Custom CRM Development"}</option>
                  <option>{"Partnership Opportunities"}</option>
                  <option>{"Others"}</option>
                </select>
              </div>
              <div className="mb-2">
                <select className="form-select" name="budget" required>
                  <option value="">{"Your Budget Range"}</option>
                  <option>{"Rs. 50,000"}</option>
                  <option>{"Rs. 50,000 - Rs. 100,000"}</option>
                  <option>{"Rs. 100,000 - Rs. 200,000"}</option>
                  <option>{"Rs. 200,000 +"}</option>
                </select>
              </div>
              <div className="mb-2">
                <textarea
                  className="form-control"
                  rows="5"
                  name="message"
                  placeholder="Enter Your Message"
                  required
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary submitbtnoff">
                {"Submit"}
              </button>
            </form>
          </div>
          <div className="copyrightfooter">
            <span>{"Copyright © 2026 Devolyt Technologies"}</span>
          </div>
        </div>
      </div>
      <footer className="laptop-footer">
        <div className="footer-brands">
          <div className="container">
            <div className="row mart30 justify-content-center">
              <div className="col-sm-12 col-lg-12 ritbrd py-lg-0 py-4">
                <div className="Copyright cr">
                  <p>
                    <b>
                      {
                        `Copyright © 2026 Devolyt Technologies - All Rights Reserved.`
                      }{" "}
                      {footerLinks.map((item, idx) => (
                        <span key={item.id}>
                          {idx > 0 && " | "}
                          <a href={item.url} target="_blank" rel="noreferrer">
                            {item.name}
                          </a>
                        </span>
                      ))}
                    </b>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
      <a
        href={`https://wa.me/${whatsappNumber}?text=Hello%2C%20I%20visited%20the%20White%20Label%20EMI%20Locker%20website.%0AI%20am%20interested%20in%20White%20Label%20EMI%20Locker%20App%20Development%20Services.%0A%0APage%20URL%3A%20https%3A%2F%2Fwhitelabelemilocker.com%2F`}
        id="whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img
          src="/assets/whatsapp.webp"
          alt="WhatsApp"
          width="50"
          height="50"
          loading="lazy"
          decoding="async"
          style={{ width: "50px", height: "50px", borderRadius: "50%" }}
        />
      </a>
      <a
        id="scrollUp"
        className=""
        href="#top"
        title="Scroll to top"
        aria-hidden="true"
      ></a>
    </>
  );
}
