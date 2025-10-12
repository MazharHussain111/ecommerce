// components/Header/Header.tsx (updated)
'use client';
import { useState, useEffect } from 'react';
import "./Header.css";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  // Update cart count from localStorage
  useEffect(() => {
    const updateCartCount = () => {
      const cart = JSON.parse(localStorage.getItem('shopnow-cart') || '[]');
      const totalItems = cart.reduce((sum: number, item: any) => sum + item.quantity, 0);
      setCartCount(totalItems);
    };

    // Initial update
    updateCartCount();

    // Listen for storage changes (from other tabs/windows)
    window.addEventListener('storage', updateCartCount);
    
    // Custom event for cart updates within same tab
    const handleCartUpdate = () => updateCartCount();
    window.addEventListener('cartUpdated', handleCartUpdate);

    return () => {
      window.removeEventListener('storage', updateCartCount);
      window.removeEventListener('cartUpdated', handleCartUpdate);
    };
  }, []);

  return (
    <header>
      {/* Announcement Bar */}
      <div className="announcement-bar">
        <div className="announcement-content">
          <i className="fas fa-shipping-fast"></i>
          <span>Free cash on delivery All over Pakistan | Special discounts for first-time customers!</span>
        </div>
      </div>

      {/* Main Header */}
      <div className="main-header">
        <div className="container">
          {/* Logo */}
          <div className="logo-section">
            <div className="logo">SN</div>
            <div className="logo-text">
              <div className="main">ShopNow</div>
              <div className="tagline">PREMIUM SHOPPING</div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search for products..."
              className="search-input"
            />
            <button className="search-button">
              <i className="fas fa-search"></i> Search
            </button>
          </div>

          {/* Header Actions */}
          <div className="header-actions">
            {/* Wishlist */}
            <div className="action-item wishlist">
              <div className="action-icon">
                <i className="fas fa-heart"></i>
              </div>
              <div className="action-text">Wishlist</div>
              <div className="wishlist-count">5</div>
            </div>

            {/* Cart */}
            <a href="/cart" className="action-item cart">
              <div className="action-icon">
                <i className="fas fa-shopping-cart"></i>
              </div>
              <div className="action-text">Cart</div>
              <div className="cart-count">{cartCount}</div>
            </a>

            {/* Profile Dropdown */}
            <div className="profile-dropdown">
              <div className="profile-item">
                <img
                  src="https://i.pravatar.cc/150?img=12"
                  alt="Profile"
                  className="profile-avatar"
                />
                <div className="profile-info">
                  <div className="profile-name">Sarah</div>
                  <div className="profile-role">Gold Member</div>
                </div>
              </div>
              <div className="dropdown-menu">
                <div className="dropdown-header">
                  <div className="profile-name">Sarah Khan</div>
                  <div className="profile-role">sarah@example.com</div>
                </div>
                <a href="#">
                  <i className="fas fa-user"></i> My Profile
                </a>
                <a href="#">
                  <i className="fas fa-shopping-bag"></i> Orders
                </a>
                <a href="#">
                  <i className="fas fa-heart"></i> Wishlist
                </a>
                <a href="#">
                  <i className="fas fa-cog"></i> Settings
                </a>
                <a href="#">
                  <i className="fas fa-sign-out-alt"></i> Logout
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="main-navigation">
        <div className="container">
          <ul className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`}>
            <li><a href="/">Home</a></li>
            <li><a href="/products">Products</a></li>
            <li><a href="/deals">Deals</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/contact">Contact Us</a></li>
          </ul>

          {/* Mobile Toggle */}
          <div 
            className="mobile-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <i className="fas fa-bars"></i>
          </div>

          {/* Navigation Actions */}
          <div className="nav-actions">
            <div className="discount-badge">
              <i className="fas fa-percentage"></i> 30% OFF
            </div>
          </div>
        </div>
      </nav>

      {/* Overlay for mobile menu */}
      <div 
        className={`overlay ${isMobileMenuOpen ? 'active' : ''}`}
        onClick={() => setIsMobileMenuOpen(false)}
      ></div>
    </header>
  );
}