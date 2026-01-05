const Footer = () => {
    return (
        <>
            <footer className="footer">
                <div className="container">
                    <div className="footer-grid">
                        <div className="footer-brand">
                            <a href="/home" className="logo-area" style={{paddingBottom: "20px"}}>
                                <div className="logo-icon">
                                    <span className="material-symbols-outlined">account_balance_wallet</span>
                                </div>
                                <h1 className="brand-name">SpendTrack</h1>
                            </a>

                            <p className="brand-desc">
                                The #1 financial tracking tool for modern spenders. Secure, simple, and smart.
                            </p>

                            <div className="social-icons">
                            <a href="#"><span className="material-symbols-outlined">public</span></a>
                            <a href="#"><span className="material-symbols-outlined">mail</span></a>
                            </div>
                        </div>

                        <div className="footer-column">
                            <h4>Product</h4>
                            <a href="#">Features</a>
                            <a href="#">Pricing</a>
                            <a href="#">Enterprise</a>
                            <a href="#">Security</a>
                        </div>

                        <div className="footer-column">
                            <h4>Resources</h4>
                            <a href="#">Blog</a>
                            <a href="#">Help Center</a>
                            <a href="#">Guides</a>
                            <a href="#">API Status</a>
                        </div>

                        <div className="footer-column">
                            <h4>Company</h4>
                            <a href="#">About Us</a>
                            <a href="#">Careers</a>
                            <a href="#">Legal</a>
                            <a href="/contact">Contact</a>
                        </div>
                        </div>

                        <div className="footer-bottom">
                        <p>© 2026 SpendTrack Inc. All rights reserved.</p>
                        <div className="footer-links">
                            <a href="#">Privacy Policy</a>
                            <a href="#">Terms of Service</a>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
};

export default Footer;