import React from 'react';
import { Target, Lightbulb, Users, CheckCircle, Award, Sun, Zap, ShieldCheck, Headset, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './About.css';

const About = () => {
  return (
    <div className="about-page animate-fade-in">


      {/* About Us Section */}
      <section className="our-story-section section-padding">
        <div className="container">
          <div className="story-grid">
            <div className="story-image-wrapper animate-fade-up delay-1">
              <img src="/about-story-img.png" alt="Our Team" className="story-img" />
              <div className="experience-badge">
                <h3>5+</h3>
                <p>Years of<br/>Experience</p>
              </div>
            </div>
            <div className="story-content animate-fade-up delay-2">
              <h4 className="section-eyebrow">Who We Are</h4>
              <h2 className="section-title text-left">Ekvarta Energy Solutions</h2>
              <p className="section-desc">
                At <strong>Ekvarta Energy Solutions</strong>, we are committed to delivering reliable and affordable solar energy solutions across <strong>Nagpur, Maharashtra</strong>. Our goal is to help homeowners, businesses, and organizations transition to clean, sustainable power while reducing their electricity costs.
              </p>
              <p className="section-desc">
                Founded with a vision to promote green energy, we provide end-to-end solar services—from initial consultation and site assessment to installation and ongoing maintenance. Whether you're looking to install a rooftop solar system for your home or a large-scale solution for your business, we ensure a smooth and efficient experience.
              </p>
              <p className="section-desc">
                Our mission is to make solar energy accessible to everyone who wants to install solar panels and contribute to a cleaner environment. We believe in quality, transparency, and customer satisfaction, which is why we use trusted technology and follow industry best practices in every project we undertake.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="mission-vision-section bg-light-gray section-padding">
        <div className="container">
          <div className="text-center mb-50">
            <h4 className="section-eyebrow">Our Strengths</h4>
            <h2 className="section-title">Why Choose Us?</h2>
          </div>
          
          <div className="features-grid">
            <div className="mv-card hover-up">
              <div className="mv-icon-wrapper bg-orange-light"><Sun className="text-orange" size={32} /></div>
              <h3>Complete Solutions</h3>
              <p>Complete solar solutions under one roof, from initial consultation to final installation.</p>
            </div>
            
            <div className="mv-card hover-up">
              <div className="mv-icon-wrapper bg-green-light"><Users className="text-green" size={32} /></div>
              <h3>Experienced Team</h3>
              <p>An experienced and dedicated team of professionals committed to excellence.</p>
            </div>

            <div className="mv-card hover-up">
              <div className="mv-icon-wrapper bg-orange-light"><Zap className="text-orange" size={32} /></div>
              <h3>Customized Systems</h3>
              <p>Customized systems tailored specifically based on your unique energy needs.</p>
            </div>

            <div className="mv-card hover-up">
              <div className="mv-icon-wrapper bg-green-light"><ShieldCheck className="text-green" size={32} /></div>
              <h3>Long-Term Savings</h3>
              <p>Focus on long-term savings and promoting environmental sustainability.</p>
            </div>

            <div className="mv-card hover-up">
              <div className="mv-icon-wrapper bg-orange-light"><Headset className="text-orange" size={32} /></div>
              <h3>Reliable Support</h3>
              <p>Reliable after-sales support to ensure your system runs optimally for years.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Leadership */}
      <section className="leadership-section section-padding">
        <div className="container">
          <div className="text-center mb-50">
            <h4 className="section-eyebrow">Meet The Team</h4>
            <h2 className="section-title">Our Leadership</h2>
            <p className="section-desc mx-auto text-center" style={{maxWidth: '700px'}}>
              Together, our leadership team brings vision, technical expertise, and a customer-first approach to deliver efficient solar solutions you can trust.
            </p>
          </div>

          <div className="leadership-grid">
            <div className="leader-card hover-up">
              <div className="leader-avatar">
                <Users size={48} className="text-green" />
              </div>
              <h3 className="leader-name">Akash Dnyaneshwar Misal</h3>
              <p className="leader-role text-gradient-orange">Proprietor</p>
            </div>

            <div className="leader-card hover-up">
              <div className="leader-avatar">
                <Users size={48} className="text-green" />
              </div>
              <h3 className="leader-name">Tanmay Mukundrao Akade</h3>
              <p className="leader-role text-gradient-orange">Managing Director</p>
            </div>

            <div className="leader-card hover-up">
              <div className="leader-avatar">
                <Users size={48} className="text-green" />
              </div>
              <h3 className="leader-name">Aditya Chawhan</h3>
              <p className="leader-role text-gradient-orange">CEO</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta-section section-padding">
        <div className="container">
          <div className="cta-box bg-dark-slate text-center">
            <h2 className="text-white mb-15">Ready to switch to solar?</h2>
            <p className="text-light mb-30">Contact <strong>Ekvarta Energy Solutions</strong> today and take the first step toward clean, cost-effective energy.</p>
            <Link to="/contact" className="btn btn-primary">
              Contact Us <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;

