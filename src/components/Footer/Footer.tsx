// components/Footer/Footer.tsx
'use client';
import { useState, useEffect } from 'react';
import { dataService } from '../../app/services/dataService';
import { NavigationLink } from '../../app/types'
import './footer.css';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [footerLinks, setFooterLinks] = useState<NavigationLink[]>([]);

  useEffect(() => {
    // Fetch footer links from data service
    const links = dataService.getFooterNavigationLinks();
    setFooterLinks(links);
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && !isSubscribed) {
      console.log('Subscribing email:', email);
      setIsSubscribed(true);
      setEmail('');
      
      setTimeout(() => {
        setIsSubscribed(false);
      }, 3000);
    }
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          {/* Logo Section */}
          <div className="footer-logo-section">
            <div className="footer-logo">
              <div className="logo">SN</div>
              <div className="footer-logo-text">
                <div className="main">ShopNow</div>
                <div className="tagline">PREMIUM SHOPPING</div>
              </div>
            </div>
            <p className="footer-description">
              Your trusted online shopping destination in Pakistan. We offer premium products with fast delivery and excellent customer service.
            </p>
            <div className="footer-social">
              <a href="#" className="social-link">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="social-link">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="social-link">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="social-link">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-links-section">
            <h3 className="footer-title">Quick Links</h3>
            <ul className="footer-links">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.text}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="footer-links-section">
            <h3 className="footer-title">Categories</h3>
            <ul className="footer-links">
              <li><a href="/products?category=electronics">Electronics</a></li>
              <li><a href="/products?category=fashion">Fashion</a></li>
              <li><a href="/products?category=home">Home & Garden</a></li>
              <li><a href="/products?category=beauty">Beauty & Health</a></li>
              <li><a href="/products?category=sports">Sports & Outdoors</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer-newsletter">
            <h3 className="footer-title">Newsletter</h3>
            <p className="footer-description">
              Subscribe to get updates on new products and special offers
            </p>
            <form onSubmit={handleSubscribe} className="newsletter-form">
              <div className="input-group">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="newsletter-input"
                  required
                />
                <button type="submit" className="newsletter-button">
                  <i className="fas fa-paper-plane"></i>
                </button>
              </div>
            </form>
            {isSubscribed && (
              <div className="success-message">
                <i className="fas fa-check-circle"></i>
                Thank you for subscribing!
              </div>
            )}
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <div className="copyright">
              © 2024 ShopNow. All rights reserved.
            </div>
            <div className="footer-bottom-links">
              <a href="/privacy">Privacy Policy</a>
              <a href="/terms">Terms of Service</a>
              <a href="/refund">Refund Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}