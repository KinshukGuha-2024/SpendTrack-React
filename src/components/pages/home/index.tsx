import Footer from "../../layouts/footer";
import Header from "../../layouts/header";
import avatar1 from "../../../assets/images/avatar.jpg";
import avatar2 from "../../../assets/images/avatar2.png";
import avatar3 from "../../../assets/images/avatar3.png";

const HomePage = () => {
  return (
    <>
      <Header />
      <div className="home-page">
        <section className="hero-section">
          <div className="home-container hero-grid">
            <div className="hero-copy">
              <div className="hero-badge">
                <span className="material-symbols-outlined icon-sm">verified</span>
                #1 Rated Spending Tracker App 2026
              </div>
              <h1 className="hero-title">
                Master your money, <span className="gradient-text">effortlessly.</span>
              </h1>
              <p className="hero-subtitle">
                Stop wondering where your money went. SpendTrack gives you the clarity you need to save more, spend less, and achieve financial freedom.
              </p>
              <div className="hero-actions">
                <a className="btn-primary" href="/auth/register">
                  Get Started
                  <span className="material-symbols-outlined">arrow_forward</span>
                </a>
                <a className="btn-secondary" href="#">
                  <span className="material-symbols-outlined">play_circle</span>
                  Watch Demo
                </a>
              </div>
              <div className="hero-social">
                <div className="avatar-row">
                  <img className="avatar avatar-1" src={avatar1} alt="" />
                  <img className="avatar avatar-2" src={avatar2} alt="" />
                  <img className="avatar avatar-3" src={avatar3} alt="" />
                </div>
                <p>Join 50,000+ smart spenders</p>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-glow"></div>
              <div className="dashboard-card">
                <div className="dashboard-header">
                  <div>
                    <span className="label">Total Balance</span>
                    <span className="balance">$24,562.00</span>
                  </div>
                  <div className="circle-icon">
                    <span className="material-symbols-outlined">wallet</span>
                  </div>
                </div>
                <div className="chart-bars">
                  <div className="chart-bar bar-40"></div>
                  <div className="chart-bar bar-60"></div>
                  <div className="chart-bar bar-30"></div>
                  <div className="chart-bar bar-75"></div>
                  <div className="chart-bar bar-90"></div>
                  <div className="chart-bar bar-50"></div>
                </div>
                <div className="txn-list">
                  <div className="txn-row">
                    <div className="txn-left">
                      <div className="txn-icon orange">
                        <span className="material-symbols-outlined icon-sm">shopping_cart</span>
                      </div>
                      <div>
                        <p className="txn-title">Grocery</p>
                        <p className="txn-time">Today, 10:23 AM</p>
                      </div>
                    </div>
                    <span className="txn-amount">-$120.50</span>
                  </div>
                  <div className="txn-row">
                    <div className="txn-left">
                      <div className="txn-icon blue">
                        <span className="material-symbols-outlined icon-sm">subscriptions</span>
                      </div>
                      <div>
                        <p className="txn-title">Netflix</p>
                        <p className="txn-time">Yesterday</p>
                      </div>
                    </div>
                    <span className="txn-amount">-$15.00</span>
                  </div>
                </div>
              </div>
              <div className="floating-card floating-income bounce-medium">
                <div className="floating-row">
                  <div className="floating-icon income">
                    <span className="material-symbols-outlined">trending_up</span>
                  </div>
                  <div>
                    <p className="floating-label">Income</p>
                    <p className="floating-value">+$4,250</p>
                  </div>
                </div>
              </div>
              <div className="floating-card floating-warning bounce-slow">
                <div className="floating-row">
                  <div className="floating-icon warning">
                    <span className="material-symbols-outlined">warning</span>
                  </div>
                  <div>
                    <p className="floating-label">Over Budget</p>
                    <p className="floating-value">Dining Out</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="logo-section">
          <div className="home-container">
            <p className="logo-eyebrow">Trusted by teams at</p>
            <div className="logo-row">
              <span className="logo-name">ACME Corp</span>
              <span className="logo-name">GlobalBank</span>
              <span className="logo-name">Stark Industries</span>
              <span className="logo-name">Wayne Ent.</span>
              <span className="logo-name">Cyberdyne</span>
            </div>
          </div>
        </section>

        <section className="features-section" id="features">
          <div className="home-container">
            <div className="section-header">
              <h2 className="section-title">Everything you need to control your spending</h2>
              <p className="section-subtitle">Powerful tools designed to help you organize your financial life, all in one place.</p>
            </div>
            <div className="feature-grid">
              <div className="feature-card">
                <div className="feature-icon primary">
                  <span className="material-symbols-outlined">pie_chart</span>
                </div>
                <h3 className="card-title">Smart Budgeting</h3>
                <p className="card-text">
                  Set monthly limits for categories like Food or Travel. We'll alert you when you're getting close to your limit so you never overspend.
                </p>
              </div>
              <div className="feature-card">
                <div className="feature-icon blue">
                  <span className="material-symbols-outlined">category</span>
                </div>
                <h3 className="card-title">Auto Categorization</h3>
                <p className="card-text">
                  No more manual entry. SpendTrack automatically categorizes your transactions so you can see exactly where your money goes instantly.
                </p>
              </div>
              <div className="feature-card">
                <div className="feature-icon purple">
                  <span className="material-symbols-outlined">monitoring</span>
                </div>
                <h3 className="card-title">Financial Reports</h3>
                <p className="card-text">
                  Get detailed weekly and monthly reports. Visualize your spending habits with beautiful charts and actionable insights.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="how-section" id="how-it-works">
          <div className="home-container how-grid">
            <div className="how-copy">
              <h2 className="section-title">See your full financial picture in real-time.</h2>
              <p className="section-subtitle">
                Connect all your bank accounts and credit cards securely. We aggregate your data into one intuitive dashboard so you don't have to log in to multiple sites.
              </p>
              <ul className="checklist">
                <li>
                  <div className="check-icon">
                    <span className="material-symbols-outlined icon-sm">check</span>
                  </div>
                  <span>Bank-level 256-bit encryption</span>
                </li>
                <li>
                  <div className="check-icon">
                    <span className="material-symbols-outlined icon-sm">check</span>
                  </div>
                  <span>Real-time sync with 10,000+ banks</span>
                </li>
                <li>
                  <div className="check-icon">
                    <span className="material-symbols-outlined icon-sm">check</span>
                  </div>
                  <span>Export data to CSV or PDF</span>
                </li>
              </ul>
              <a className="link-cta" href="#">
                Learn more about security
                <span className="material-symbols-outlined icon-sm">arrow_forward</span>
              </a>
            </div>
            <div className="how-visual">
              <div className="mock-window">
                <div className="mock-topbar">
                  <span className="mock-title">Dashboard</span>
                  <div className="mock-avatar"></div>
                </div>
                <div className="mock-body">
                  <div className="mock-balance">
                    <p className="label">Total Balance</p>
                    <p className="value">$12,450</p>
                  </div>
                  <div className="mock-card small">
                    <div className="icon-circle blue"></div>
                    <div className="line-sm"></div>
                    <div className="line-lg"></div>
                  </div>
                  <div className="mock-card small">
                    <div className="icon-circle orange"></div>
                    <div className="line-sm"></div>
                    <div className="line-lg"></div>
                  </div>
                  <div className="mock-card wide">
                    <div className="line-lg"></div>
                    <div className="line-sm"></div>
                    <div className="progress">
                      <div className="progress-fill"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="testimonials-section" id="testimonials">
          <div className="home-container">
            <div className="section-header center">
              <h2 className="section-title">Loved by thousands</h2>
              <p className="section-subtitle">Don't just take our word for it.</p>
            </div>
            <div className="card-grid">
              <div className="testimonial-card">
                <div className="stars">
                  <span className="material-symbols-outlined icon-fill icon-sm">star</span>
                  <span className="material-symbols-outlined icon-fill icon-sm">star</span>
                  <span className="material-symbols-outlined icon-fill icon-sm">star</span>
                  <span className="material-symbols-outlined icon-fill icon-sm">star</span>
                  <span className="material-symbols-outlined icon-fill icon-sm">star</span>
                </div>
                <p className="testimonial-text">
                  "SpendTrack completely changed how I look at my finances. I saved $3,000 in my first three months just by seeing where my money was going."
                </p>
                <div className="testimonial-footer">
                  <div className="avatar-large" data-img="32"></div>
                  <div>
                    <p className="testimonial-name">Sarah Jenkins</p>
                    <p className="testimonial-role">Graphic Designer</p>
                  </div>
                </div>
              </div>
              <div className="testimonial-card">
                <div className="stars">
                  <span className="material-symbols-outlined icon-fill icon-sm">star</span>
                  <span className="material-symbols-outlined icon-fill icon-sm">star</span>
                  <span className="material-symbols-outlined icon-fill icon-sm">star</span>
                  <span className="material-symbols-outlined icon-fill icon-sm">star</span>
                  <span className="material-symbols-outlined icon-fill icon-sm">star</span>
                </div>
                <p className="testimonial-text">
                  "The automatic categorization is a lifesaver. I used to spend hours on spreadsheets, now it's all done for me instantly."
                </p>
                <div className="testimonial-footer">
                  <div className="avatar-large" data-img="11"></div>
                  <div>
                    <p className="testimonial-name">Marcus Chen</p>
                    <p className="testimonial-role">Software Engineer</p>
                  </div>
                </div>
              </div>
              <div className="testimonial-card">
                <div className="stars">
                  <span className="material-symbols-outlined icon-fill icon-sm">star</span>
                  <span className="material-symbols-outlined icon-fill icon-sm">star</span>
                  <span className="material-symbols-outlined icon-fill icon-sm">star</span>
                  <span className="material-symbols-outlined icon-fill icon-sm">star</span>
                  <span className="material-symbols-outlined icon-fill icon-sm">star</span>
                </div>
                <p className="testimonial-text">
                  "The budgeting alerts are fantastic. They gently nudge me when I'm overspending on coffee. Highly recommended!"
                </p>
                <div className="testimonial-footer">
                  <div className="avatar-large" data-img="5"></div>
                  <div>
                    <p className="testimonial-name">Emily Roberts</p>
                    <p className="testimonial-role">Marketing Director</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="pricing-section" id="pricing">
          <div className="home-container">
            <div className="section-header center">
              <h2 className="section-title">Simple, transparent pricing</h2>
              <p className="section-subtitle">Choose the plan that fits your financial goals.</p>
            </div>
            <div className="pricing-grid">
              <div className="pricing-card">
                <h3 className="card-title">Starter</h3>
                <p className="card-text">Perfect for students and beginners.</p>
                <div className="price">
                  <span className="price-amount">$0</span>
                  <span className="price-period">/mo</span>
                </div>
                <a className="btn-outline" href="#">
                  Get Started
                </a>
                <ul className="feature-list">
                  <li><span className="material-symbols-outlined icon-green">check</span>Connect 1 Bank Account</li>
                  <li><span className="material-symbols-outlined icon-green">check</span>Basic Budgeting</li>
                  <li><span className="material-symbols-outlined icon-green">check</span>Manual Transaction Entry</li>
                </ul>
              </div>
              <div className="pricing-card featured">
                <div className="pill">Most Popular</div>
                <h3 className="card-title">Pro</h3>
                <p className="card-text">For serious budgeters.</p>
                <div className="price">
                  <span className="price-amount">$9</span>
                  <span className="price-period">/mo</span>
                </div>
                <a className="btn-solid" href="#">
                  Start Free Trial
                </a>
                <ul className="feature-list">
                  <li><span className="material-symbols-outlined icon-primary">check</span>Unlimited Accounts</li>
                  <li><span className="material-symbols-outlined icon-primary">check</span>Auto-Categorization</li>
                  <li><span className="material-symbols-outlined icon-primary">check</span>Advanced Reports</li>
                  <li><span className="material-symbols-outlined icon-primary">check</span>Goal Tracking</li>
                </ul>
              </div>
              <div className="pricing-card">
                <h3 className="card-title">Family</h3>
                <p className="card-text">Manage household finances together.</p>
                <div className="price">
                  <span className="price-amount">$19</span>
                  <span className="price-period">/mo</span>
                </div>
                <a className="btn-outline" href="#">
                  Get Started
                </a>
                <ul className="feature-list">
                  <li><span className="material-symbols-outlined icon-green">check</span>Everything in Pro</li>
                  <li><span className="material-symbols-outlined icon-green">check</span>Up to 5 User Accounts</li>
                  <li><span className="material-symbols-outlined icon-green">check</span>Shared Budgets</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="cta-section">
          <div className="home-container">
            <div className="cta-card">
              <div className="cta-pattern"></div>
              <div className="cta-body">
                <h2 className="cta-title">Ready to take control?</h2>
                <p className="cta-subtitle">
                  Join thousands of users who have transformed their financial health with SpendTrack. Start your free 30-day trial today.
                </p>
                <div className="cta-actions">
                  <a className="btn-light" href="/auth/register">
                    Sign Up Now
                  </a>
                  <a className="btn-ghost" href="#">
                    Contact Sales
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
};

export default HomePage;
