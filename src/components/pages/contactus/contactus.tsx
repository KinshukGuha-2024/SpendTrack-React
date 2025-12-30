import Footer from "../../layouts/footer";
import Header from "../../layouts/header";

const ContactUs = () => {
    return (
        <>
            <Header />
            <main className="contact-page">
                <div className="contact-wrapper">
                    <div className="contact-left">
                        <div className="contact-intro">
                            <span className="contact-badge">Contact Us</span>
                            <h1 className="contact-title">Let's get in touch.</h1>
                            <p className="contact-subtitle">
                                Have questions about your subscription, a technical issue, or just want to send feedback? Fill out
                                the form below.
                            </p>
                        </div>

                        <form action="#" className="contact-form" method="POST">
                            <div className="form-field">
                                <label className="contact-label" htmlFor="fullName">
                                    Full Name
                                </label>
                                <input className="contact-input" id="fullName" placeholder="e.g. Jane Smith" type="text" />
                            </div>

                            <div className="form-field">
                                <label className="contact-label" htmlFor="emailAddress">
                                    Email Address
                                </label>
                                <input className="contact-input" id="emailAddress" placeholder="jane@company.com" type="email" />
                            </div>

                            <div className="form-field">
                                <label className="contact-label" htmlFor="subject">
                                    Subject
                                </label>
                                <div className="select-wrapper">
                                    <select className="contact-select" defaultValue="" id="subject">
                                        <option disabled value="">
                                            Select a topic...
                                        </option>
                                        <option value="billing">Billing &amp; Subscription</option>
                                        <option value="technical">Technical Support</option>
                                        <option value="partnership">Partnership Inquiry</option>
                                        <option value="other">Other</option>
                                    </select>
                                    <span className="material-symbols-outlined select-icon">expand_more</span>
                                </div>
                            </div>

                            <div className="form-field">
                                <label className="contact-label" htmlFor="message">
                                    Message
                                </label>
                                <textarea
                                    className="contact-textarea"
                                    id="message"
                                    placeholder="How can we help you today?"
                                    rows={5}
                                ></textarea>
                            </div>

                            <div className="captcha-row">
                                <div className="captcha-box">
                                    <div aria-hidden="true" className="captcha-check"></div>
                                    <span className="captcha-text">I'm not a robot</span>
                                    <div className="captcha-meta">
                                        <img
                                            alt="reCAPTCHA logo"
                                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBB26VUi0aXTvjQZliFI_6dMLayv7TaE4-7uHDedFDh2P6UpbJE3UvTYpXgOUSIYkVjY5bE8ta2CL_ijeElL6IfatyiuSVOjN1EZ_mcomsUFclm_6_oGHTckB19lkWVcOfYFBj6jnptg72tKqdEfjH1R8E5riPy1TNdgZYBI6n0fNwSsq-jP3EtqSnSWst6MKm39bZkeFMc8w9u9I68eAAhx-nhbgR7g6jwLLvofX8As7PTUZpCZMhf-APlZLXrCgWQn13fpynoM9k"
                                        />
                                        <span className="captcha-logo-text">reCAPTCHA</span>
                                        <div className="captcha-links">
                                            <a href="#">Privacy</a>
                                            <span>-</span>
                                            <a href="#">Terms</a>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <button className="contact-submit" type="submit">
                                Send Message
                                <span className="material-symbols-outlined">send</span>
                            </button>
                        </form>
                    </div>

                    <div className="contact-right">
                        <div className="contact-map-card">
                            <div className="map-pattern"></div>
                            <div className="map-marker">
                                <span className="material-symbols-outlined">location_on</span>
                                <div className="map-shadow"></div>
                            </div>
                            <div className="contact-map-label">
                                <div className="map-dot"></div>
                                <span>New York Office</span>
                            </div>
                        </div>

                        <div className="contact-info-card">
                            <div className="info-header">
                                <h3>Contact Information</h3>
                                <p>Reach out directly via email or visit us at our HQ.</p>
                            </div>
                            <div className="info-list">
                                <div className="info-item">
                                    <div className="info-icon">
                                        <span className="material-symbols-outlined">mail</span>
                                    </div>
                                    <div className="info-copy">
                                        <span className="info-label">Email Us</span>
                                        <a className="info-main" href="mailto:support@spendtracker.com">
                                            support@spendtracker.com
                                        </a>
                                        <span className="info-help">We reply within 24 hours</span>
                                    </div>
                                </div>

                                <div className="info-item">
                                    <div className="info-icon">
                                        <span className="material-symbols-outlined">domain</span>
                                    </div>
                                    <div className="info-copy">
                                        <span className="info-label">Visit Us</span>
                                        <p className="info-main">123 Finance Street, Suite 400, NY 10001</p>
                                        <a className="info-link" href="#">
                                            Get Directions
                                        </a>
                                    </div>
                                </div>

                                <div className="info-item">
                                    <div className="info-icon">
                                        <span className="material-symbols-outlined">schedule</span>
                                    </div>
                                    <div className="info-copy">
                                        <span className="info-label">Support Hours</span>
                                        <p className="info-main">Mon-Fri: 9am - 6pm EST</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="contact-mobile">
                        <div className="contact-mobile-card">
                            <h3>Contact Details</h3>
                            <div className="mobile-list">
                                <div className="mobile-item">
                                    <span className="material-symbols-outlined contact-primary">mail</span>
                                    <a className="mobile-text" href="mailto:support@spendtracker.com">
                                        support@spendtracker.com
                                    </a>
                                </div>
                                <div className="mobile-item">
                                    <span className="material-symbols-outlined contact-primary">location_on</span>
                                    <span className="mobile-text">123 Finance Street, NY</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
};

export default ContactUs;
