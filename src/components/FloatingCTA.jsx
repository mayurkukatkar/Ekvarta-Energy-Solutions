import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';

const FloatingCTA = () => {
  return (
    <div className="floating-cta">
      <a href="https://wa.me/918208079925" target="_blank" rel="noopener noreferrer" className="float-btn float-whatsapp">
        <MessageCircle size={28} />
      </a>
      <a href="tel:+918208079925" className="float-btn float-call">
        <Phone size={28} />
      </a>
    </div>
  );
};

export default FloatingCTA;
