import { useEffect, useRef } from "react";
export default function CallModal({ onClose }) {
  const panel = useRef(null);
  useEffect(() => {
    const previous = document.activeElement;
    panel.current?.querySelector("input")?.focus();
    return () => previous?.focus();
  }, []);
  return (
    <div
      ref={panel}
      onClick={(event) => {
        if (
          event.target.closest(".lead-modal-close") ||
          event.target.id === "exampleModal"
        )
          onClose();
      }}
    >
      <div
        className="modal fade show"
        id="exampleModal"
        role="dialog"
        aria-modal="true"
        aria-label="Get a Call"
        tabIndex="-1"
        aria-labelledby="exampleModalLabel"
        style={{
          display: "block",
          backgroundColor: "rgba(0, 0, 0, 0.6)",
          zIndex: "1055",
        }}
      >
        <div className="modal-dialog modal-lg lead-modal-dialog">
          <div className="modal-content">
            <div className="modal-header border-0 p-0">
              <h5 className="modal-title" id="exampleModalLabel"></h5>
            </div>
            <div className="modal-body p-0">
              <div className="btn-popup-wrapper">
                <div className="app_form_wrap">
                  <div className="flex_wrapper">
                    <div className="app_form_left">
                      <div className="heading2">
                        {"Giving your "}
                        <span>{"vision"}</span>
                        <br />
                        {" a smooth transition"}
                        <br />
                        {" to reality"}
                      </div>
                      <div className="heading6">
                        {"By enabling an innovative digital experience"}
                        <br />
                        {" that fulfills new-age demands."}
                      </div>
                    </div>
                    <div className="app_form_rght">
                      <div className="contact_form_wrap">
                        <button
                          type="button"
                          className="btn-close lead-modal-close"
                          aria-label="Close"
                        ></button>
                        <form>
                          <div className="cont_form_group" id="footer_name_div">
                            <input
                              type="text"
                              className="typedtext"
                              placeholder="Full name*"
                              id="footer_name1"
                              name="footer_name1"
                              maxLength="50"
                              required
                              defaultValue=""
                            />
                            <label>{"Full name"}</label>
                          </div>
                          <div className="cont_form_group" id="footer_mail_div">
                            <input
                              type="email"
                              id="footer_mail1"
                              placeholder="E-Mail ID*"
                              className="typedtext"
                              name="footer_mail1"
                              maxLength="50"
                              autoComplete="off"
                              required
                              defaultValue=""
                            />
                            <label>{"E-Mail ID"}</label>
                          </div>
                          <div
                            className="cont_form_group"
                            id="footer_contact_div"
                          >
                            <input
                              type="text"
                              className="typedtext"
                              placeholder="Contact Number*"
                              maxLength="15"
                              id="footer_phonenumber1"
                              name="footer_phonenumber1"
                              required
                              defaultValue=""
                            />
                            <label>{"Contact Number"}</label>
                          </div>
                          <div className="cont_form_group txtarea">
                            <textarea
                              name="footer_message1"
                              className="typedtext"
                              id="footer_message1"
                              placeholder="Message(Optional)"
                            ></textarea>
                            <label>{"Message(Optional)"}</label>
                          </div>
                          <div
                            className="cont_form_group btn_sec"
                            id="footer_capt_div"
                          >
                            <div className="flex_wrapper align_center space_between">
                              <div className="form_captcha">
                                <div className="captcha">
                                  <span className="captchtext captcha-num">
                                    {"5 + 4 = "}
                                  </span>
                                  <input
                                    autoComplete="off"
                                    className="type_text"
                                    type="number"
                                    id="captcha"
                                    name="capt"
                                    maxLength="2"
                                    required
                                    defaultValue=""
                                  />
                                </div>
                              </div>
                            </div>
                            <div className="cont_form_group bottom_sec">
                              <div className="common__btn blue_btn contact_form_btn">
                                <button
                                  type="submit"
                                  className="btn_line btn-effect"
                                  id="footer_form_btn2"
                                >
                                  <span>{"Submit"}</span>
                                </button>
                              </div>
                              <div className="our_response">
                                {"In Just "}
                                <strong>{"10 min"}</strong>
                                {" You Will Get A Response"}
                              </div>
                            </div>
                            <div id="add_cta_field"></div>
                          </div>
                        </form>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="cont_formbtm">
            <div className="flex_wrapper align_center space_between">
              <div className="delivered_products">
                <p>
                  <span>{"1600+ "}</span>
                  {"transformation engineers delivered"}
                </p>
                <p>
                  <span>{"3000+"}</span>
                  {" game-changing products."}
                </p>
              </div>
              <div className="app_badges">
                <div className="flex_wrapper align_center space_between">
                  <div className="badge_col">
                    <figure>
                      <img
                        src="/assets/entrepreneur-form-logo.svg"
                        alt="App Development Company Of The Year"
                        width="90"
                        height="24"
                        loading="lazy"
                        decoding="async"
                      />
                    </figure>
                    <span>
                      {"App Development"}
                      <br />
                      {" Company Of The Year"}
                    </span>
                  </div>
                  <div className="badge_col">
                    <figure>
                      <img
                        src="/assets/deloitte-icon.svg"
                        alt="Most Promising Mobile App Solution Provider"
                        width="95"
                        height="18"
                        loading="lazy"
                        decoding="async"
                      />
                    </figure>
                    <span>
                      {"Technology Fast 50"}
                      <br />
                      {" 2023"}
                    </span>
                  </div>
                  <div className="badge_col">
                    <figure>
                      <img
                        src="/assets/statista-form-logo.svg"
                        alt="India's Growth Champions in IT"
                        width="82"
                        height="17"
                        loading="lazy"
                        decoding="async"
                      />
                    </figure>
                    <span>
                      {"India's Growth"}
                      <br />
                      {" Champions in IT"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className="modal-backdrop fade show"
        style={{ zIndex: 1050 }}
        onClick={onClose}
      />
    </div>
  );
}
