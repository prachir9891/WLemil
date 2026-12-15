import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { useSiteData } from "../context/SiteDataContext.jsx";
import "./SiteHeader.css";

const policyPaths = new Set([
  "/disclaimer",
  "/terms-and-conditions",
  "/acceptable-use-policy",
  "/privacy-policy",
]);

export default function SiteHeader() {
  const { headerMenu, settings, notifications } = useSiteData();
  const [companyOpen, setCompanyOpen] = useState(false);
  const [policyOpen, setPolicyOpen] = useState(false);
  const companyRef = useRef(null);
  const policyPinned = useRef(false);
  const companyPinned = useRef(false);
  const { pathname } = useLocation();

  const topLinks = headerMenu?.filter((item) => !item.parent) || null;
  const companyLinks = headerMenu?.filter((item) => item.parent === "Company") || null;
  const policyLinks = headerMenu?.filter((item) => item.parent === "Our Policy") || null;
  const phoneHref = settings.phone ? `tel:${settings.phone.replace(/\s+/g, "")}` : "tel:+918882653043";
  const mailHref = settings.email ? `mailto:${settings.email}` : "mailto:info@mobileemilocker.com";
  const latestNotice = notifications[0] || null;

  function closeMenus() {
    policyPinned.current = false;
    companyPinned.current = false;
    setCompanyOpen(false);
    setPolicyOpen(false);
  }

  useEffect(() => {
    if (!policyPaths.has(pathname)) closeMenus();
  }, [pathname]);
  useEffect(() => {
    function dismiss(event) {
      if (!companyRef.current?.contains(event.target)) closeMenus();
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, []);

  function toggleMenu(event, policy = false) {
    event.preventDefault();
    event.stopPropagation();
    if (policy) setPolicyOpen((open) => !open);
    else {
      if (companyPinned.current) closeMenus();
      else {
        companyPinned.current = true;
        setCompanyOpen(true);
      }
    }
  }

  return (
    <>
      <nav
        role="navigation"
        className="hc-offcanvas-nav hc-nav-1 nav-levels-expand nav-position-left disable-body close-no-label "
        aria-hidden="true"
        aria-labelledby="hc-nav-1"
        style={{ visibility: "hidden" }}
      >
        <div className="nav-container">
          <div
            className="nav-wrapper nav-wrapper-0"
            data-level="0"
            data-index="0"
          >
            <div className="nav-content">
              <h2 className="nav-title">{"Niwax Menu"}</h2>
              <ul
                role="menu"
                aria-level="1"
                className="bottom-nav"
                aria-label="Niwax Menu"
              >
                <li className="nav-close">
                  <div className="nav-item-wrapper">
                    <a
                      href="#close"
                      role="menuitem"
                      tabIndex="0"
                      aria-label="Close Menu"
                    >
                      <span></span>
                    </a>
                  </div>
                </li>
                <li className="prb">
                  <div className="nav-item-wrapper">
                    <a
                      href={phoneHref}
                      className="nav-item"
                      tabIndex="0"
                      role="menuitem"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 384 384"
                      >
                        <path d="M353.188,252.052c-23.51,0-46.594-3.677-68.469-10.906c-10.719-3.656-23.896-0.302-30.438,6.417l-43.177,32.594 c-50.073-26.729-80.917-57.563-107.281-107.26l31.635-42.052c8.219-8.208,11.167-20.198,7.635-31.448 c-7.26-21.99-10.948-45.063-10.948-68.583C132.146,13.823,118.323,0,101.333,0H30.813C13.823,0,0,13.823,0,30.813 C0,225.563,158.438,384,353.188,384c16.99,0,30.813-13.823,30.813-30.813v-70.323C384,265.875,370.177,252.052,353.188,252.052z"></path>
                      </svg>
                    </a>
                  </div>
                </li>
                <li className="prb">
                  <div className="nav-item-wrapper">
                    <a
                      href={mailHref}
                      className="nav-item"
                      tabIndex="0"
                      role="menuitem"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                      >
                        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"></path>
                        <path d="M0 0h24v24H0z" fill="none"></path>
                      </svg>
                    </a>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </nav>
      <header
        className="nav-bg-b main-header navfix fixed-top menu-white "
        style={{ background: "#fff" }}
      >
        {latestNotice && (
          <div
            role="status"
            style={{
              background: "#0c53d8",
              color: "#fff",
              fontSize: "13px",
              padding: "6px 16px",
              textAlign: "center",
            }}
          >
            {latestNotice.url ? (
              <a href={latestNotice.url} style={{ color: "#fff", textDecoration: "underline" }}>
                {latestNotice.name}: {latestNotice.message}
              </a>
            ) : (
              <span>
                {latestNotice.name}: {latestNotice.message}
              </span>
            )}
          </div>
        )}
        <div className="container-fluid m-pad">
          <div className="menu-header">
            <div className="dsk-logo">
              <a className="nav-brand" href="/">
                <img
                  src="/assets/Mobile-EMI-Locker.svg"
                  alt="White Label EMI Locker"
                  className="mega-white-logo"
                  width="240"
                  height="54"
                />
                <img
                  src="/assets/Mobile-EMI-Locker.svg"
                  alt="White Label EMI Locker"
                  className="mega-darks-logo"
                  width="240"
                  height="54"
                />
              </a>
            </div>
            <div
              className="custom-nav bottom-menu"
              role="navigation"
              style={{ marginTop: "0px" }}
            >
              <ul className="nav-list">
                {topLinks ? (
                  <li>
                    {topLinks.map((item) => (
                      <a key={item.id} className="menu-links" href={item.url}>
                        {item.name}
                      </a>
                    ))}
                  </li>
                ) : (
                  <>
                    <li>
                      <a className="menu-links" href="/">
                        {"HOME"}
                      </a>
                    </li>
                    <li>
                      <a className="menu-links" href="/white-label-emi-locker">
                        {"White Label EMI Locker"}
                      </a>
                      <a className="menu-links" href="/pricing">
                        {"Pricing"}
                      </a>
                      <a className="menu-links" href="/faqs">
                        {"FAQs"}
                      </a>
                    </li>
                  </>
                )}
                <li
                  ref={companyRef}
                  className="dropdown about-us"
                  onMouseEnter={() => setCompanyOpen(true)}
                  onMouseLeave={() => {
                    if (!policyPinned.current && !companyPinned.current)
                      closeMenus();
                  }}
                  onFocus={(event) => {
                    if (event.target.matches(":focus-visible"))
                      setCompanyOpen(true);
                  }}
                  onBlur={(event) => {
                    if (
                      !policyPinned.current &&
                      !companyPinned.current &&
                      !event.currentTarget.contains(event.relatedTarget)
                    )
                      closeMenus();
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") {
                      event.stopPropagation();
                      companyRef.current.querySelector("a").focus();
                      closeMenus();
                    }
                    if (
                      event.key === "ArrowDown" &&
                      event.target.getAttribute("href") === "#company"
                    ) {
                      event.preventDefault();
                      setCompanyOpen(true);
                      requestAnimationFrame(() =>
                        companyRef.current
                          .querySelector(".dropdown-item")
                          .focus(),
                      );
                    }
                  }}
                >
                  <a
                    className="nav-link menu-links"
                    href="#company"
                    aria-controls="company-navigation"
                    aria-expanded={companyOpen}
                    onClick={toggleMenu}
                  >
                    {"Company"}
                  </a>
                  <ul
                    id="company-navigation"
                    onClick={(event) => {
                      const link = event.target.closest("a");
                      if (
                        link?.getAttribute("href")?.startsWith("/") &&
                        !link.closest("#policy-navigation")
                      )
                        closeMenus();
                      else if (link?.closest("#policy-navigation")) {
                        policyPinned.current = true;
                        setCompanyOpen(true);
                        setPolicyOpen(true);
                      }
                    }}
                    className={`dropdown-menu${companyOpen ? " show" : ""}`}
                  >
                    {companyLinks ? (
                      companyLinks.map((item) => (
                        <li key={item.id}>
                          <a className="dropdown-item" href={item.url}>
                            {item.name}
                          </a>
                        </li>
                      ))
                    ) : (
                      <>
                        <li>
                          <a className="dropdown-item" href="/about-us">
                            {"About Us"}
                          </a>
                        </li>
                        <li>
                          <a className="dropdown-item" href="/mission-vision">
                            {"Mission & Vision"}
                          </a>
                        </li>
                        <li>
                          <a className="dropdown-item" href="/why-choose-us">
                            {"Why Choose Us"}
                          </a>
                        </li>
                        <li>
                          <a className="dropdown-item" href="/contact-us">
                            {"Contact Us"}
                          </a>
                        </li>
                        <li>
                          <a className="dropdown-item" href="/premium-clients">
                            {"Premium Clients"}
                          </a>
                        </li>
                        <li>
                          <a
                            className="dropdown-item"
                            href="/business-case-studies"
                          >
                            {"Business Case Studies"}
                          </a>
                        </li>
                        <li>
                          <a className="dropdown-item" href="/blog">
                            {"Blog"}
                          </a>
                        </li>
                      </>
                    )}
                    <li
                      className="nav-item dropdown submenu2"
                      onMouseEnter={() => setPolicyOpen(true)}
                      onMouseLeave={() => {
                        policyPinned.current = false;
                        setPolicyOpen(false);
                      }}
                      onFocus={(event) => {
                        if (event.target.matches(":focus-visible"))
                          setPolicyOpen(true);
                      }}
                      onBlur={(event) => {
                        if (
                          !policyPinned.current &&
                          !event.currentTarget.contains(event.relatedTarget)
                        )
                          setPolicyOpen(false);
                      }}
                    >
                      <a
                        className="dropdown-item"
                        href="#policy"
                        aria-controls="policy-navigation"
                        aria-expanded={policyOpen}
                        onClick={(event) => toggleMenu(event, true)}
                      >
                        {"Our Policy"}{" "}
                        <span
                          style={{
                            position: "absolute",
                            right: "6px",
                            top: "8px",
                          }}
                        >
                          <svg
                            className="svg-inline--fa fa-sort-down fa-w-10"
                            aria-hidden="true"
                            focusable="false"
                            data-prefix="fas"
                            data-icon="sort-down"
                            role="img"
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 320 512"
                          >
                            <path
                              fill="currentColor"
                              d="M41 288h238c21.4 0 32.1 25.9 17 41L177 448c-9.4 9.4-24.6 9.4-33.9 0L24 329c-15.1-15.1-4.4-41 17-41z"
                            ></path>
                          </svg>
                        </span>
                      </a>
                      <ul
                        id="policy-navigation"
                        className={`dropdown-menu sbmnu${policyOpen ? " show" : ""}`}
                      >
                        {policyLinks ? (
                          policyLinks.map((item) => (
                            <li key={item.id}>
                              <a className="dropdown-item" href={item.url}>
                                {item.name}
                              </a>
                            </li>
                          ))
                        ) : (
                          <>
                            <li>
                              <a className="dropdown-item" href="/disclaimer">
                                {"Disclaimer"}
                              </a>
                            </li>
                            <li>
                              <a
                                className="dropdown-item"
                                href="/terms-and-conditions"
                              >
                                {"Terms of Service (ToS)"}
                              </a>
                            </li>
                            <li>
                              <a
                                className="dropdown-item"
                                href="/acceptable-use-policy"
                              >
                                {"Acceptable Use Policy (AUP)"}
                              </a>
                            </li>
                            <li>
                              <a
                                className="dropdown-item"
                                href="/terms-and-conditions"
                              >
                                {"Intellectual Property Rights"}
                              </a>
                            </li>
                            <li>
                              <a className="dropdown-item" href="/privacy-policy">
                                {"Privacy Policy"}
                              </a>
                            </li>
                          </>
                        )}
                      </ul>
                    </li>
                  </ul>
                </li>
              </ul>
              <ul className="nav-list right-end-btn">
                <li className="hidemobile">
                  <a href="#leadModal" className="bg-btn5 smllbtnn lnk">
                    {"Get a Call"}{" "}
                  </a>
                </li>
                <li className="navm- hidedesktop hambergur">
                  <a
                    className="toggle d-none hc-nav-trigger hc-nav-1"
                    role="button"
                    aria-controls="hc-nav-1"
                  ></a>
                  <a
                    className="toggle"
                    role="button"
                    aria-controls="moreoption"
                    aria-label="Open navigation menu"
                    tabIndex={0}
                  >
                    <img
                      src="/assets/more-icon.webp"
                      alt="Menu"
                      width="24"
                      height="24"
                      decoding="async"
                    />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
