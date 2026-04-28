import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Shield, TrendingUp, Sun, Leaf, BatteryCharging, ZapOff, IndianRupee, ChevronDown } from 'lucide-react';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page animate-fade-in">
      {/* 1. Hero Section - The Hook */}
      <section className="hero-section">
        <div className="hero-video-wrapper">
          <video autoPlay loop muted playsInline className="hero-video">
            <source src="/hero-video.mp4" type="video/mp4" />
          </video>
          <div className="video-overlay"></div>
        </div>
        <div className="hero-background-pattern"></div>
        <div className="container hero-container relative-z">
          <div className="hero-content">
            <div className="animate-fade-up delay-1">
              <div className="discount-badge glass-badge">
                <span className="sparkle">✨</span> Get Up to 25% Discount
              </div>
            </div>
            <h1 className="hero-title animate-fade-up delay-2">
              Stop Paying High<br/>
              <span className="text-gradient-orange">ELECTRICITY</span> BILLS. <br/>
              Switch to <span className="text-gradient-green">SOLAR.</span>
            </h1>
            <p className="hero-subtitle animate-fade-up delay-3">
              Power your tomorrow, today. Ekvarta Energy Solutions provides end-to-end solar installations across Central India, turning your roof into a money-saving asset.
            </p>
            <div className="hero-actions animate-fade-up delay-4">
              <Link to="/contact" className="btn btn-primary btn-lg glow-on-hover">Get Your Free Quote</Link>
              <Link to="/gallery" className="btn btn-outline btn-lg glow-on-hover-outline">See Our Work</Link>
            </div>
          </div>
          <div className="hero-pills-wrapper">
            <div className="glass-pill floating-1 animate-fade-up delay-3">
              <div className="pill-icon">💰</div>
              <div className="pill-text">
                <strong>Zero Bills</strong>
                <span>Massive monthly savings</span>
              </div>
            </div>
            
            <div className="glass-pill floating-2 animate-fade-up delay-4">
              <div className="pill-icon">⚡</div>
              <div className="pill-text">
                <strong>24/7 Power</strong>
                <span>No more power cuts</span>
              </div>
            </div>

            <div className="glass-pill floating-3 animate-fade-up delay-5">
              <div className="pill-icon">🌿</div>
              <div className="pill-text">
                <strong>100% Green</strong>
                <span>Zero carbon footprint</span>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-scroll-indicator animate-fade-up delay-5">
          <span>Scroll</span>
          <ChevronDown size={20} />
        </div>
      </section>

      {/* Brands Marquee - Right After Hero */}
      <section className="brands-snippet">
        <div className="container">
          <h4 className="brands-label">Our Trusted Equipment Partners</h4>
          <div className="brands-marquee-container">
            <div className="brands-marquee">
              <img className="brand-logo" src="/logos/waaree.png" alt="Waaree" />
              <img className="brand-logo" src="/logos/polycab.png" alt="Polycab" />
              <img className="brand-logo" src="/logos/kirloskar.png" alt="Kirloskar" />
              <img className="brand-logo" src="/logos/abb.png" alt="ABB" />
              <img className="brand-logo" src="/logos/adani-solar.png" alt="Adani Solar" />
              <img className="brand-logo" src="/logos/ksolare.png" alt="K.Solare" />
              <img className="brand-logo" src="/logos/renewsys.png" alt="RenewSys" />
              {/* Duplicate for infinite loop */}
              <img className="brand-logo" src="/logos/waaree.png" alt="Waaree" />
              <img className="brand-logo" src="/logos/polycab.png" alt="Polycab" />
              <img className="brand-logo" src="/logos/kirloskar.png" alt="Kirloskar" />
              <img className="brand-logo" src="/logos/abb.png" alt="ABB" />
              <img className="brand-logo" src="/logos/adani-solar.png" alt="Adani Solar" />
              <img className="brand-logo" src="/logos/ksolare.png" alt="K.Solare" />
              <img className="brand-logo" src="/logos/renewsys.png" alt="RenewSys" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. The Problem Section - The Conflict */}
      <section className="problem-section">
        <div className="container">
          <div className="problem-grid">
            <div className="problem-content animate-fade-up">
              <h4 className="section-eyebrow">The Reality</h4>
              <h2 className="section-title text-left">Are rising tariffs hurting your budget?</h2>
              <p className="section-desc">
                Every year, grid electricity prices continue to climb, taking a larger chunk out of your household or business budget. Combine that with unpredictable power cuts, and you're paying a premium for an unreliable service.
              </p>
              <ul className="pain-points">
                <li><ZapOff className="text-orange" size={24}/> Frequent and frustrating power outages.</li>
                <li><IndianRupee className="text-orange" size={24}/> Ever-increasing monthly utility bills.</li>
                <li><Leaf className="text-orange" size={24}/> Reliance on heavily polluting fossil fuels.</li>
              </ul>
            </div>
            <div className="problem-image-wrapper animate-fade-up delay-2">
               <div className="solution-card">
                  <h3>The Solar Solution</h3>
                  <p>By generating your own power, you lock in your energy costs for the next 25+ years. Once the system pays for itself, your electricity is virtually free.</p>
                  <div className="roi-stat">
                     <h4>~3-4 Years</h4>
                     <span>Average Return on Investment</span>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Why Solar - The Solution */}
      <section className="why-solar-section">
        <div className="container">
          <div className="text-center">
            <h4 className="section-eyebrow">The Benefits</h4>
            <h2 className="section-title">Let The Sun Pay Your Bills</h2>
            <p className="section-subtitle">
              Say yes to solar power today. Power your entire property and never worry about high electricity bills again.
            </p>
          </div>
          
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="icon-wrapper bg-green-light"><Shield size={32} className="text-green" /></div>
              <h3>Maintenance Free & Reliable</h3>
              <p>Once installed, solar panels require very little maintenance and offer long-lasting performance for decades.</p>
            </div>
            <div className="benefit-card">
              <div className="icon-wrapper bg-orange-light"><Leaf size={32} className="text-orange" /></div>
              <h3>Eco-Friendly to Nature</h3>
              <p>Reduce your carbon footprint and contribute to a healthier planet by using clean, renewable energy.</p>
            </div>
            <div className="benefit-card">
              <div className="icon-wrapper bg-green-light"><TrendingUp size={32} className="text-green" /></div>
              <h3>High Return on Investment</h3>
              <p>The savings on your electricity bill will completely pay off your initial investment in just a few short years.</p>
            </div>
            <div className="benefit-card">
              <div className="icon-wrapper bg-orange-light"><BatteryCharging size={32} className="text-orange" /></div>
              <h3>Energy Independence</h3>
              <p>Eliminate or drastically reduce your monthly utility bills by generating your own independent power.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. About Snippet - The Guide */}
      <section className="about-snippet">
        <div className="container about-container">
          <div className="about-image-box">
            <img src="/WhatsApp Image 2026-04-22 at 2.49.14 PM.jpeg" alt="Ekvarta Solar Installation" className="about-main-img" />
            <div className="floating-badge">
              <h2>5+</h2>
              <p>Years of<br/>Excellence</p>
            </div>
          </div>
          <div className="about-content">
            <h4 className="section-eyebrow">Your Trusted Partner</h4>
            <h2 className="section-title text-left">Committed to Central India's Greener Future</h2>
            <p className="section-desc">
              Founded in Nagpur in 2018, Ekvarta Energy Solutions is comprised of highly trained experts dedicated to the Solar Power Industry. We don't just sell panels; we engineer custom energy solutions that cut costs and deliver true value.
            </p>
            <div className="feature-list">
              <div className="feature-item"><CheckCircle size={20} className="text-green" /> End-to-end project management</div>
              <div className="feature-item"><CheckCircle size={20} className="text-green" /> Premium, Tier-1 solar components</div>
              <div className="feature-item"><CheckCircle size={20} className="text-green" /> Dedicated after-sales support</div>
            </div>
            <Link to="/about" className="btn btn-secondary mt-20">Read Our Story</Link>
          </div>
        </div>
      </section>

      {/* 5. Services Snippet - The Plan */}
      <section className="services-snippet bg-light-gray">
        <div className="container">
          <div className="text-center">
            <h4 className="section-eyebrow">Our Solutions</h4>
            <h2 className="section-title">Tailored For Your Needs</h2>
            <p className="section-subtitle">Whether it's for your home, farm, or factory, we have the perfect setup.</p>
          </div>
          
          <div className="services-grid">
            <div className="service-card hover-up">
              <div className="service-icon">☀️</div>
              <h3>Grid-Tie Systems</h3>
              <p>Perfect for urban homes. Reduce your bills by syncing directly with the local power grid.</p>
              <Link to="/services" className="service-link">Learn more <ArrowRight size={16} /></Link>
            </div>
            <div className="service-card hover-up">
              <div className="service-icon">🔋</div>
              <h3>Off-Grid Systems</h3>
              <p>Ideal for areas with frequent power cuts. Store your power in batteries for 24/7 reliability.</p>
              <Link to="/services" className="service-link">Learn more <ArrowRight size={16} /></Link>
            </div>
            <div className="service-card hover-up">
              <div className="service-icon">🏭</div>
              <h3>Commercial Solar</h3>
              <p>Large-scale installations designed to drastically reduce heavy operational expenses.</p>
              <Link to="/services" className="service-link">Learn more <ArrowRight size={16} /></Link>
            </div>
          </div>
          <div className="text-center mt-40">
             <Link to="/services" className="btn btn-primary">View All Services</Link>
          </div>
        </div>
      </section>

      {/* 6. Our Work Snippet - The Proof */}
      <section className="our-work-snippet">
        <div className="container">
          <div className="work-header">
             <div>
                <h4 className="section-eyebrow">The Proof</h4>
                <h2 className="section-title text-left m-0">Recent Installations</h2>
             </div>
             <Link to="/gallery" className="btn btn-outline">See Full Gallery</Link>
          </div>
          <div className="work-gallery">
             <div className="work-item hover-up">
                <img src="/WhatsApp Image 2026-04-22 at 2.49.14 PM (1).jpeg" alt="Residential Solar" />
                <div className="work-overlay">
                   <h4>Residential Rooftop</h4>
                </div>
             </div>
             <div className="work-item hover-up">
                <img src="/WhatsApp Image 2026-04-27 at 11.08.20 AM.jpeg" alt="Commercial Solar" />
                <div className="work-overlay">
                   <h4>Commercial Scale</h4>
                </div>
             </div>
             <div className="work-item hover-up">
                <img src="/WhatsApp Image 2026-04-27 at 11.08.22 AM (1).jpeg" alt="Rural Off-Grid" />
                <div className="work-overlay">
                   <h4>Rural Electrification</h4>
                </div>
             </div>
          </div>
        </div>
      </section>
      
      {/* 7. CTA Banner - The Call to Action */}
      <section className="cta-banner">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to eliminate your electricity bill?</h2>
            <p>Join hundreds of happy customers across Maharashtra who have made the switch to clean, affordable solar energy.</p>
            <Link to="/contact" className="btn btn-white btn-lg">Request a Free Quote</Link>
          </div>
        </div>
      </section>


    </div>
  );
};

export default Home;
