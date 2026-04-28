import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Format the message for WhatsApp
    const text = `*New Quote Request*\n\n*Name:* ${formData.name}\n*Email:* ${formData.email}\n*Phone:* ${formData.phone}\n*Requirement:* ${formData.subject}\n*Message:* ${formData.message}`;
    const encodedText = encodeURIComponent(text);
    
    // Using the primary WhatsApp number with country code +91
    const whatsappUrl = `https://wa.me/918208079925?text=${encodedText}`;
    
    // Open WhatsApp in a new tab
    window.open(whatsappUrl, '_blank');
    
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <div className="contact-page animate-fade-in">


      {/* Contact Content */}
      <section className="contact-section section-padding">
        <div className="container">
          <div className="contact-grid">
            
            {/* Contact Information */}
            <div className="contact-info-wrapper animate-fade-up delay-1">
              <h4 className="section-eyebrow">Get In Touch</h4>
              <h2 className="section-title text-left" style={{fontSize: '2.5rem', marginBottom: '30px'}}>Let's Build a Greener Future Together</h2>
              
              <div className="info-cards">
                <div className="info-card">
                  <div className="info-icon"><Phone size={24} /></div>
                  <div className="info-details">
                    <h3>Call Us</h3>
                    <p><a href="tel:+918551800208">+91 8551800208</a></p>
                    <p><a href="tel:+918208079925">+91 8208079925</a></p>
                  </div>
                </div>

                <div className="info-card">
                  <div className="info-icon"><Mail size={24} /></div>
                  <div className="info-details">
                    <h3>Email Us</h3>
                    <p><a href="mailto:energyekvarta@gmail.com">energyekvarta@gmail.com</a></p>
                  </div>
                </div>

                <div className="info-card">
                  <div className="info-icon"><MapPin size={24} /></div>
                  <div className="info-details">
                    <h3>Head Office</h3>
                    <p>Pipla Phata sq., Hudkeshwar rd,<br/>Nagpur, Maharashtra 440034</p>
                  </div>
                </div>

                <div className="info-card">
                  <div className="info-icon"><MapPin size={24} /></div>
                  <div className="info-details">
                    <h3>Branch Office</h3>
                    <p>At. Gumthala, Kamtre,<br/>Nagpur, Maharashtra 441104</p>
                  </div>
                </div>
                
                <div className="info-card">
                  <div className="info-icon"><Clock size={24} /></div>
                  <div className="info-details">
                    <h3>Working Hours</h3>
                    <p>Monday - Saturday: 9:00 AM - 7:00 PM</p>
                    <p>Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-wrapper animate-fade-up delay-2">
              <div className="form-box glass-card-light">
                <h3 className="form-title">Request a Free Quote</h3>
                <p className="form-desc">Fill out the form below and our solar experts will contact you to discuss your energy needs.</p>
                
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required placeholder="John Doe" />
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="email">Email Address *</label>
                      <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required placeholder="john@example.com" />
                    </div>
                    <div className="form-group">
                      <label htmlFor="phone">Phone Number *</label>
                      <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} required placeholder="+91 9876543210" />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="subject">Subject / Requirement</label>
                    <select id="subject" name="subject" value={formData.subject} onChange={handleChange} required>
                      <option value="" disabled>Select an option</option>
                      <option value="Residential Solar">Residential Solar</option>
                      <option value="Commercial Solar">Commercial / Industrial Solar</option>
                      <option value="Agricultural Solar">Agricultural Solar Pumps</option>
                      <option value="Solar Water Heater">Solar Water Heater</option>
                      <option value="General Inquiry">General Inquiry</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Message</label>
                    <textarea id="message" name="message" value={formData.message} onChange={handleChange} rows="4" placeholder="Tell us about your property and electricity usage..."></textarea>
                  </div>

                  <button type="submit" className="btn btn-primary submit-btn">
                    Send Message <Send size={18} />
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <iframe 
          title="Ekvarta Energy Solutions Location"
          src="https://maps.google.com/maps?q=Pipla+fata+square,+Chandrakiran+Nagar,+Nagpur,+Maharashtra+440037&t=&z=15&ie=UTF8&iwloc=&output=embed" 
          width="100%" 
          height="450" 
          style={{border: 0, display: 'block'}} 
          allowFullScreen="" 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade">
        </iframe>
      </section>
    </div>
  );
};

export default Contact;
