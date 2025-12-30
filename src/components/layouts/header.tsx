const Header = () => {
    return (
        <div className="site-wrapper">
            <header className="navbar">
                <div className="container navbar-content">
                    <a href="/home" className="logo-area" >
                        <div className="logo-icon">
                            <span className="material-symbols-outlined">account_balance_wallet</span>
                        </div>
                        <h1 className="brand-name">SpendTrack</h1>
                    </a>

                    <nav className="nav-links">
                        <a href="#features">Features</a>
                        <a href="#workflow">How it Works</a>
                        <a href="#plans">Pricing</a>
                        <a href="/contact">Contact</a>
                    </nav>

                    <div className="auth-buttons">
                        <a href="/auth/login" className="login-btn">Login</a>
                        <a href="/auth/register" className="signup-btn">Create Account</a>
                    </div>
                </div>
            </header>
        </div>
    );
}

export default Header;