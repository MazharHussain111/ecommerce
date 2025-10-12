// components/Banner/Banner.tsx
'use client';
import { useState, useEffect } from 'react';
import { dataService } from '../../app/services/dataService';
import { BannerData } from '../../app/types';
import './Banner.css';

export default function Banner() {
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [bannerData, setBannerData] = useState<BannerData[]>([]);

  useEffect(() => {
    // Fetch banner data from data service
    const banners = dataService.getBannerData();
    setBannerData(banners);
  }, []);

  useEffect(() => {
    if (isHovered || bannerData.length === 0) return;
    
    const interval = setInterval(() => {
      setCurrentBannerIndex((prev) => (prev + 1) % bannerData.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isHovered, bannerData.length]);

  const currentBanner = bannerData[currentBannerIndex];

  // Create particles effect
  useEffect(() => {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    particlesContainer.innerHTML = '';
    const particleCount = 30;
    
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.classList.add('particle');
      
      const size = Math.random() * 5 + 3;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      particle.style.animationDelay = `${Math.random() * 15}s`;
      
      particlesContainer.appendChild(particle);
    }
  }, []);

  if (!currentBanner) return null;

  return (
    <section 
      className="banner-section"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Particle Background */}
      <div className="particles-container" id="particles"></div>
      
      {/* Background Overlay */}
      <div className="banner-background">
        <div className="banner-overlay"></div>
      </div>

      <div className="banner-container">
        {/* Content */}
        <div className="banner-content">
          {bannerData.map((banner, index) => (
            <div 
              key={banner.id} 
              className={`content-item ${index === currentBannerIndex ? 'active' : ''}`}
            >
              <div className="banner-badge">
                <i className={banner.badgeIcon}></i>
                <span>{banner.badgeText}</span>
              </div>
              
              <h1 className="banner-title">
                {banner.title}
              </h1>
              
              <p className="banner-description">
                {banner.description}
              </p>
              
              <div className="banner-actions">
                <button className="banner-btn primary">
                  {banner.buttonText} <i className="fas fa-arrow-right"></i>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Image */}
        <div className="banner-image">
          <div className="image-container">
            <img
              src={currentBanner.image}
              alt={currentBanner.title}
              className="banner-image-content"
            />
            <div className="image-overlay"></div>
            
            {/* Floating Cards */}
            <div className="floating-elements">
              <div className="floating-card card-1">
                <div className="card-icon">
                  <i className="fas fa-tag"></i>
                </div>
                <div className="card-text">
                  <span className="discount">50% OFF</span>
                  <span className="category">Electronics</span>
                </div>
              </div>
              
              <div className="floating-card card-2">
                <div className="card-icon">
                  <i className="fas fa-gift"></i>
                </div>
                <div className="card-text">
                  <span className="discount">Free Gift</span>
                  <span className="category">On Orders $100+</span>
                </div>
              </div>
              
              <div className="floating-card card-3">
                <div className="card-icon">
                  <i className="fas fa-bolt"></i>
                </div>
                <div className="card-text">
                  <span className="discount">Flash Sale</span>
                  <span className="category">Limited Time</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

     

   
    </section>
  );
}