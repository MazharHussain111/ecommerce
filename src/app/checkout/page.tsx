// app/checkout/page.tsx
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import './checkout.css';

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

interface OrderData {
  orderId: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  paymentMethod: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  orderDate: string;
  estimatedDelivery: string;
}

export default function CheckoutPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderData, setOrderData] = useState<OrderData | null>(null);
  const [processing, setProcessing] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    paymentMethod: 'cod'
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem('shopnow-cart') || '[]');
    setCartItems(cart);
    setLoading(false);
  }, []);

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

  const shippingFee = 0; // Free shipping
  const subtotal = calculateSubtotal();
  const discount = calculateDiscount();
  const total = subtotal - discount + shippingFee;

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    else if (!/^\d{11}$/.test(formData.phone.replace(/\D/g, ''))) newErrors.phone = 'Phone number must be 11 digits';
    
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setProcessing(true);

    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const order: OrderData = {
        orderId: 'SN' + Date.now(),
        customerName: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        city: formData.city,
        paymentMethod: formData.paymentMethod,
        items: cartItems,
        subtotal,
        discount,
        shipping: shippingFee,
        total,
        orderDate: new Date().toLocaleDateString('en-PK'),
        estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString('en-PK')
      };

      setOrderData(order);
      setOrderSuccess(true);
      
      // Clear cart
      localStorage.removeItem('shopnow-cart');
      window.dispatchEvent(new Event('cartUpdated'));
      
    } catch (error) {
      console.error('Order failed:', error);
      alert('Order failed. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-light">
        <Header />
        <div className="pt-32 pb-16">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading checkout...</p>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (cartItems.length === 0 && !orderSuccess) {
    return (
      <div className="min-h-screen bg-light">
        <Header />
        <div className="pt-32 pb-16">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <div className="empty-cart">
              <div className="empty-cart-icon">
                <i className="fas fa-shopping-cart"></i>
              </div>
              <h2 className="empty-cart-title">Your cart is empty</h2>
              <p className="empty-cart-text">
                Please add some items to your cart before proceeding to checkout.
              </p>
              <Link href="/products" className="continue-shopping">
                <i className="fas fa-arrow-left"></i>
                Continue Shopping
              </Link>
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
      
      <main className="checkout-page">
        <div className="checkout-container">
          <div className="checkout-header">
            <h1 className="checkout-title">Checkout</h1>
            <p className="checkout-subtitle">
              Complete your order with secure checkout
            </p>
          </div>

          <form onSubmit={handlePlaceOrder}>
            <div className="checkout-content">
              {/* Checkout Form */}
              <div className="checkout-form-section">
                <h2 className="section-title">Shipping Information</h2>
                
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">First Name *</label>
                    <input
                      type="text"
                      name="firstName"
                      className={`form-input ${errors.firstName ? 'error' : ''}`}
                      value={formData.firstName}
                      onChange={handleInputChange}
                      placeholder="Enter your first name"
                    />
                    {errors.firstName && <div className="error-message">{errors.firstName}</div>}
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">Last Name *</label>
                    <input
                      type="text"
                      name="lastName"
                      className={`form-input ${errors.lastName ? 'error' : ''}`}
                      value={formData.lastName}
                      onChange={handleInputChange}
                      placeholder="Enter your last name"
                    />
                    {errors.lastName && <div className="error-message">{errors.lastName}</div>}
                  </div>
                </div>
                
                <div className="form-group">
                  <label className="form-label">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    className={`form-input ${errors.email ? 'error' : ''}`}
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email"
                  />
                  {errors.email && <div className="error-message">{errors.email}</div>}
                </div>
                
                <div className="form-group">
                  <label className="form-label">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    className={`form-input ${errors.phone ? 'error' : ''}`}
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="03XX XXXXXXX"
                  />
                  {errors.phone && <div className="error-message">{errors.phone}</div>}
                </div>
                
                <div className="form-group">
                  <label className="form-label">Delivery Address *</label>
                  <input
                    type="text"
                    name="address"
                    className={`form-input ${errors.address ? 'error' : ''}`}
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Enter your complete address"
                  />
                  {errors.address && <div className="error-message">{errors.address}</div>}
                </div>
                
                <div className="form-group">
                  <label className="form-label">City *</label>
                  <input
                    type="text"
                    name="city"
                    className={`form-input ${errors.city ? 'error' : ''}`}
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="Enter your city"
                  />
                  {errors.city && <div className="error-message">{errors.city}</div>}
                </div>

                {/* Payment Method */}
                <div className="payment-method">
                  <h2 className="section-title">Payment Method</h2>
                  
                  <div className="payment-options">
                    <label className={`payment-option ${formData.paymentMethod === 'cod' ? 'selected' : ''}`}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="cod"
                        checked={formData.paymentMethod === 'cod'}
                        onChange={handleInputChange}
                      />
                      <div className="payment-icon">
                        <i className="fas fa-money-bill-wave"></i>
                      </div>
                      <div className="payment-info">
                        <div className="payment-title">Cash on Delivery</div>
                        <div className="payment-description">
                          Pay when you receive your order
                        </div>
                      </div>
                    </label>
                    
                    <label className={`payment-option ${formData.paymentMethod === 'card' ? 'selected' : ''}`}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="card"
                        checked={formData.paymentMethod === 'card'}
                        onChange={handleInputChange}
                      />
                      <div className="payment-icon">
                        <i className="fas fa-credit-card"></i>
                      </div>
                      <div className="payment-info">
                        <div className="payment-title">Credit/Debit Card</div>
                        <div className="payment-description">
                          Pay securely with your card
                        </div>
                      </div>
                    </label>
                    
                    <label className={`payment-option ${formData.paymentMethod === 'jazzcash' ? 'selected' : ''}`}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="jazzcash"
                        checked={formData.paymentMethod === 'jazzcash'}
                        onChange={handleInputChange}
                      />
                      <div className="payment-icon">
                        <i className="fas fa-mobile-alt"></i>
                      </div>
                      <div className="payment-info">
                        <div className="payment-title">JazzCash</div>
                        <div className="payment-description">
                          Pay via JazzCash wallet
                        </div>
                      </div>
                    </label>
                  </div>
                </div>
              </div>

              {/* Order Summary */}
              <div className="order-summary-section">
                <h2 className="section-title">Order Summary</h2>
                
                <div className="order-items">
                  {cartItems.map((item) => (
                    <div key={item.id} className="order-item">
                      <Image
                        src={item.image}
                        alt={item.title}
                        className="order-item-image"
                        width={60}
                        height={60}
                      />
                      <div className="order-item-details">
                        <div className="order-item-title">{item.title}</div>
                        <div className="order-item-price">{item.currentPrice}</div>
                        <div className="order-item-quantity">Qty: {item.quantity}</div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="order-totals">
                  <div className="total-row">
                    <span className="total-label">Subtotal</span>
                    <span className="total-value">₨ {subtotal.toLocaleString()}</span>
                  </div>
                  
                  {discount > 0 && (
                    <div className="total-row">
                      <span className="total-label">Discount</span>
                      <span className="total-value text-green-600">
                        -₨ {discount.toLocaleString()}
                      </span>
                    </div>
                  )}
                  
                  <div className="total-row">
                    <span className="total-label">Shipping</span>
                    <span className="total-value">
                      {shippingFee === 0 ? 'Free' : `₨ ${shippingFee}`}
                    </span>
                  </div>
                  
                  <div className="total-row final">
                    <span className="total-label">Total</span>
                    <span className="total-value">₨ {total.toLocaleString()}</span>
                  </div>
                </div>
                
                <button
                  type="submit"
                  className="place-order-btn"
                  disabled={processing}
                >
                  {processing ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      Processing Order...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-shopping-bag"></i>
                      Place Order
                    </>
                  )}
                </button>
                
                <div className="security-notice">
                  <i className="fas fa-shield-alt"></i>
                  Your order is secure and encrypted
                </div>
              </div>
            </div>
          </form>
        </div>
      </main>

      {/* Success Modal */}
      {orderSuccess && orderData && (
        <div className="success-modal">
          <div className="modal-content">
            <div className="success-icon">
              <i className="fas fa-check"></i>
            </div>
            
            <h2 className="modal-title">Order Placed Successfully!</h2>
            
            <p className="modal-message">
              Thank you for your order! We have received your order and will begin processing it immediately.
              You will receive a confirmation email shortly.
            </p>
            
            <div className="order-details">
              <div className="order-detail">
                <span>Order ID:</span>
                <strong>{orderData.orderId}</strong>
              </div>
              <div className="order-detail">
                <span>Total Amount:</span>
                <strong>₨ {orderData.total.toLocaleString()}</strong>
              </div>
              <div className="order-detail">
                <span>Payment Method:</span>
                <strong>Cash on Delivery</strong>
              </div>
              <div className="order-detail">
                <span>Estimated Delivery:</span>
                <strong>{orderData.estimatedDelivery}</strong>
              </div>
            </div>
            
            <div className="modal-actions">
              <Link href="/products" className="btn-primary">
                <i className="fas fa-shopping-bag"></i>
                Continue Shopping
              </Link>
              <Link href="/orders" className="btn-secondary">
                <i className="fas fa-clipboard-list"></i>
                View Orders
              </Link>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}