import React, { useState, useEffect } from 'react';
import { X, ZoomIn } from 'lucide-react';
import './Gallery.css';

const Gallery = () => {
  const projects = [
    {
      src: "WhatsApp Image 2026-04-22 at 2.49.14 PM (1).jpeg",
      title: "Residential Rooftop Triumph",
      story: "When this family in Nagpur approached us, they were tired of unpredictable electricity bills. We designed a custom grid-tie system seamlessly integrated into their home's modern architecture. Today, this setup generates enough clean power to run their entire household year-round, turning their roof into a silent, money-saving asset."
    },
    {
      src: "WhatsApp Image 2026-04-22 at 2.49.14 PM.jpeg",
      title: "Powering the Farm",
      story: "Agriculture demands reliable power, yet rural grids can be inconsistent. We deployed a robust off-grid setup for this local farm, ensuring their vital water pumps operate continuously regardless of grid outages. It's not just an installation; it's securing their crops and their livelihood."
    },
    {
      src: "WhatsApp Image 2026-04-27 at 11.08.20 AM.jpeg",
      title: "Commercial Scale Independence",
      story: "For a local manufacturing unit, high operational costs were eating into profits. Our engineering team engineered a large-scale rooftop solar plant that now offsets nearly 70% of their daily energy consumption. The business has drastically reduced its overhead while proudly achieving its sustainability goals."
    },
    {
      src: "WhatsApp Image 2026-04-27 at 11.08.21 AM.jpeg",
      title: "The Sustainable Society",
      story: "A multi-family residential complex wanted to go green. We utilized their shared rooftop space to build a system dedicated to powering common areas, elevators, and outdoor lighting. The result? A significant reduction in monthly maintenance fees for all residents and a greener community."
    },
    {
      src: "WhatsApp Image 2026-04-27 at 11.08.22 AM (1).jpeg",
      title: "Rural Electrification",
      story: "Bringing reliable power to remote locations is one of our core missions. This off-grid system, equipped with high-capacity battery backup, means the lights stay on even when the main grid fails. It brings modern convenience and safety to areas that need it most."
    },
    {
      src: "WhatsApp Image 2026-04-27 at 11.08.22 AM.jpeg",
      title: "Thermal Efficiency",
      story: "Beyond electricity, heating water consumes massive amounts of energy. This custom solar thermal installation provides zero-cost hot water year-round for the client. It’s a simple, elegant change that drastically reduced their carbon footprint and gas dependency."
    },
    {
      src: "WhatsApp Image 2026-04-27 at 11.08.23 AM (1).jpeg",
      title: "The Hybrid Solution",
      story: "Some clients want the best of both worlds. We installed this sophisticated hybrid setup that allows the owner to earn credits through net-metering while maintaining a dedicated battery reserve. When blackouts hit, their critical appliances never miss a beat."
    },
    {
      src: "WhatsApp Image 2026-04-27 at 11.08.23 AM.jpeg",
      title: "Maximizing Limited Space",
      story: "Urban roofs can be cramped, but that shouldn't stop anyone from going solar. Through creative engineering, high-efficiency panels, and optimal tilting structures, we achieved maximum energy yield in a minimal footprint for this city residence."
    },
    {
      src: "WhatsApp Image 2026-04-27 at 11.08.24 AM.jpeg",
      title: "Industrial Powerhouse",
      story: "Transforming a massive, unused factory roof into an active power plant. This heavy-duty installation is built to withstand harsh industrial environments while churning out massive amounts of clean wattage, proving that heavy industry and green energy can coexist."
    },
    {
      src: "WhatsApp Image 2026-04-27 at 4.38.31 PM.jpeg",
      title: "The Eco-Friendly Workspace",
      story: "A forward-thinking corporate office decided to power their workspace with clean energy. The sleek, flush-mounted panel arrangement perfectly complements the building's contemporary architecture, inspiring employees and clients alike with their commitment to the planet."
    },
    {
      src: "WhatsApp Image 2026-04-27 at 4.38.34 PM.jpeg",
      title: "A Greener Tomorrow",
      story: "Every panel counts. This installation is a testament to the cumulative power of individual choices. By transitioning to solar, this single property prevents tons of CO2 emissions annually. We are proud to help our clients lead the way in sustainable, responsible living."
    }
  ];

  const [selectedImage, setSelectedImage] = useState(null);

  // Prevent scrolling when lightbox is open
  useEffect(() => {
    if (selectedImage) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [selectedImage]);

  const openLightbox = (img) => setSelectedImage(img);
  const closeLightbox = () => setSelectedImage(null);

  return (
    <div className="gallery-page animate-fade-in">


      {/* Gallery Story List */}
      <section className="gallery-section section-padding">
        <div className="container">
          <div className="text-center mb-50">
            <h4 className="section-eyebrow">Our Work</h4>
            <h2 className="section-title">Stories Behind The Panels</h2>
            <p className="section-subtitle">Every installation has a purpose. Read how we are changing lives and businesses through sustainable energy.</p>
          </div>

          <div className="project-story-list">
            {projects.map((project, index) => (
              <div 
                key={index} 
                className={`project-story-row animate-fade-up ${index % 2 === 1 ? 'reverse' : ''}`}
              >
                <div className="story-image-col" onClick={() => openLightbox(project.src)}>
                  <img src={`/${project.src}`} alt={project.title} loading="lazy" />
                  <div className="story-image-overlay">
                    <ZoomIn className="zoom-icon" size={48} />
                  </div>
                </div>
                <div className="story-content-col">
                  <span className="story-number">{(index + 1).toString().padStart(2, '0')}</span>
                  <h3>{project.title}</h3>
                  <p>{project.story}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="lightbox" onClick={closeLightbox}>
          <div className="lightbox-close" onClick={closeLightbox}>
            <X size={36} />
          </div>
          <div className="lightbox-content" onClick={e => e.stopPropagation()}>
            <img src={`/${selectedImage}`} alt="Enlarged solar installation" />
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
