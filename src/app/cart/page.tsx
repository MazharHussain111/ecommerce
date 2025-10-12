// app/cart/page.tsx
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import './Cart.css';

interface CartItem {
  id: number;
  title: string;
  image: string;
  currentPrice: string;
  originalPrice: string;
  quantity: number;
  category: string;
  discount?: string;
}

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCartItems = () => {
      const cart = JSON.parse(localStorage.getItem('shopnow-cart') || '[]');
      setCartItems(cart);
      setLoading(false);
    };

    loadCartItems();
    window.addEventListener('cartUpdated', loadCartItems);
    
    return () => {
      window.removeEventListener('cartUpdated', loadCartItems);
    };
  }, []);

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    
    const updatedCart = cartItems.map(item =>
      item.id === id ? { ...item, quantity: newQuantity } : item
    );
    
    setCartItems(updatedCart);
    localStorage.setItem('shopnow-cart', JSON.stringify(updatedCart));
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const removeItem = (id: number) => {
    const updatedCart = cartItems.filter(item => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem('shopnow-cart', JSON.stringify(updatedCart));
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => {
      const price = parseFloat(item.currentPrice.replace(/[^0-9.]/g, ''));
      return total + (price * item.quantity);
    }, 0);
  };

  const calculateDiscount = () => {
    return cartItems.reduce((total, item) => {
      if (item.originalPrice && item.originalPrice !== item.currentPrice) {
        const originalPrice = parseFloat(item.originalPrice.replace(/[^0-9.]/g, ''));
        const currentPrice = parseFloat(item.currentPrice.replace(/[^0-9.]/g, ''));
        return total + ((originalPrice - currentPrice) * item.quantity);
      }
      return total;
    }, 0);
  };

  const shippingFee = cartItems.length > 0 ? 0 : 0; // Free shipping
  const subtotal = calculateSubtotal();
  const discount = calculateDiscount();
  const total = subtotal - discount + shippingFee;

  if (loading) {
    return (
      <div className="min-h-screen bg-light">
        <Header />
        <div className="pt-32 pb-16">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading cart...</p>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light">
      <Header />
      
      <main className="cart-page">
        <div className="cart-container">
          <div className="cart-header">
            <h1 className="cart-title">Shopping Cart</h1>
            <p className="cart-subtitle">
              Review your items and proceed to checkout
            </p>
          </div>

          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-cart-icon">
                <i className="fas fa-shopping-cart"></i>
              </div>
              <h2 className="empty-cart-title">Your cart is empty</h2>
              <p className="empty-cart-text">
                Looks like you haven&apos;t added any items to your cart yet.
              </p>
              <Link href="/products" className="continue-shopping">
                <i className="fas fa-arrow-left"></i>
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="cart-content">
              {/* Cart Items */}
              <div className="cart-items">
                <h2 className="text-xl font-semibold mb-4">
                  Cart Items ({cartItems.length})
                </h2>
                
                {cartItems.map((item) => (
                  <div key={item.id} className="cart-item">
                    <Image
                      src={item.image}
                      alt={item.title}
                      className="cart-item-image"
                      width={100}
                      height={100}
                    />
                    
                    <div className="cart-item-details">
                      <h3 className="cart-item-title">{item.title}</h3>
                      <p className="cart-item-category">{item.category}</p>
                      <p className="cart-item-price">{item.currentPrice}</p>
                      
                      <div className="cart-item-quantity">
                        <button
                          className="quantity-btn"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          -
                        </button>
                        <input
                          type="number"
                          className="quantity-input"
                          value={item.quantity}
                          onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                          min="1"
                        />
                        <button
                          className="quantity-btn"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                    
                    <div className="cart-item-total">
                      ₨ {(parseFloat(item.currentPrice.replace(/[^0-9.]/g, '')) * item.quantity).toLocaleString()}
                    </div>
                    
                    <button
                      className="cart-item-remove"
                      onClick={() => removeItem(item.id)}
                      title="Remove item"
                    >
                      <i className="fas fa-trash"></i>
                    </button>
                  </div>
                ))}
                
                <div className="mt-6 text-center">
                  <Link href="/products" className="continue-shopping">
                    <i className="fas fa-arrow-left"></i>
                    Continue Shopping
                  </Link>
                </div>
              </div>

              {/* Order Summary */}
              <div className="cart-summary">
                <h2 className="summary-title">Order Summary</h2>
                
                <div className="summary-details">
                  <div className="summary-row">
                    <span className="summary-label">Subtotal</span>
                    <span className="summary-value">₨ {subtotal.toLocaleString()}</span>
                  </div>
                  
                  {discount > 0 && (
                    <div className="summary-row">
                      <span className="summary-label">Discount</span>
                      <span className="summary-value text-green-600">
                        -₨ {discount.toLocaleString()}
                      </span>
                    </div>
                  )}
                  
                  <div className="summary-row">
                    <span className="summary-label">Shipping</span>
                    <span className="summary-value">
                      {shippingFee === 0 ? 'Free' : `₨ ${shippingFee}`}
                    </span>
                  </div>
                  
                  <div className="summary-row">
                    <span className="summary-label">Total</span>
                    <span className="summary-value summary-total">
                      ₨ {total.toLocaleString()}
                    </span>
                  </div>
                </div>
                
                <Link 
                  href="/checkout" 
                  className="checkout-btn"
                >
                  <i className="fas fa-lock"></i>
                  Proceed to Checkout
                </Link>
                
                <p className="text-center text-sm text-gray-600 mt-4">
                  <i className="fas fa-truck mr-2"></i>
                  Free cash on delivery all over Pakistan
                </p>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}