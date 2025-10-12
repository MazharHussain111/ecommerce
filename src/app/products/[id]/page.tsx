// app/products/[id]/page.tsx (updated)
'use client';
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Header from '../../../components/Header/Header';
import Footer from '../../../components/Footer/Footer';
import ProductCard from '../../../components/ProductCard/ProductCard';
import { dataService } from '../../../app/services/dataService';
import { Product } from '../../../app/types';
import './ProductDetail.css';

// Enhanced product data structure to match data.json
interface ProductDetail {
  id: number;
  badge?: {
    type: 'sale' | 'hot' | 'new';
    text: string;
  };
  image: string;
  category: string;
  title: string;
  description: string;
  rating: number;
  reviewCount: number;
  currentPrice: string;
  originalPrice?: string;
  discount?: string;
  // Additional detail page fields
  brand?: string;
  fullDescription?: string;
  inStock?: boolean;
  stockCount?: number;
  sku?: string;
  tags?: string[];
  features?: string[];
  specifications?: {
    [key: string]: string;
  };
  images?: string[];
  colors?: { name: string; value: string }[];
  sizes?: string[];
}

export default function ProductDetail() {
  const params = useParams();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(0);
  const [activeTab, setActiveTab] = useState('description');
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [showCartPopup, setShowCartPopup] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });
  const [showZoom, setShowZoom] = useState(false);
  const [product, setProduct] = useState<ProductDetail | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProductData = async () => {
      try {
        const productId = parseInt(params.id as string);
        
        // Fetch product from data service
        const productData = dataService.getProductById(productId);
        
        if (productData) {
          // Enhance product data for detail page
          const enhancedProduct: ProductDetail = {
            ...productData,
            brand: "Premium Brand",
            fullDescription: `${productData.description} This premium product offers exceptional quality and performance. Designed with cutting-edge technology and superior materials, it provides an unparalleled user experience. Perfect for both casual users and professionals who demand the best.`,
            inStock: true,
            stockCount: Math.floor(Math.random() * 50) + 10,
            sku: `SN-${productData.id.toString().padStart(4, '0')}`,
            tags: ["Premium", "Best Seller", "New Arrival"],
            features: [
              "High-quality materials",
              "Advanced technology",
              "Long-lasting performance",
              "Easy to use",
              "Eco-friendly design"
            ],
            specifications: {
              "Material": "Premium Quality",
              "Dimensions": "Standard Size",
              "Weight": "Lightweight",
              "Warranty": "1 Year",
              "Color Options": "Multiple"
            },
            images: [
              productData.image,
              productData.image, // In real app, use different images
              productData.image,
              productData.image
            ],
            colors: [
              { name: "Black", value: "#000000" },
              { name: "Silver", value: "#C0C0C0" },
              { name: "Space Gray", value: "#717378" }
            ],
            sizes: ["Standard", "Large", "XL"]
          };
          
          setProduct(enhancedProduct);
          
          // Fetch related products from same category
          const related = dataService.getProductsByCategory(productData.category)
            .filter(p => p.id !== productId)
            .slice(0, 3);
          setRelatedProducts(related);
        }
      } catch (error) {
        console.error('Error loading product:', error);
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      loadProductData();
    }
  }, [params.id]);

  const handleAddToCart = () => {
    if (!product) return;
    
    setIsAddingToCart(true);
    
    const cartItem = {
      id: product.id,
      title: product.title,
      image: product.images?.[0] || product.image,
      currentPrice: product.currentPrice,
      originalPrice: product.originalPrice,
      quantity: quantity,
      category: product.category,
      color: product.colors?.[selectedColor]?.name || 'Default',
      size: product.sizes?.[selectedSize] || 'Standard'
    };

    const existingCart = JSON.parse(localStorage.getItem('shopnow-cart') || '[]');
    const existingItemIndex = existingCart.findIndex((item: any) => 
      item.id === cartItem.id && item.color === cartItem.color && item.size === cartItem.size
    );

    let updatedCart;
    if (existingItemIndex > -1) {
      updatedCart = existingCart.map((item: any, index: number) =>
        index === existingItemIndex 
          ? { ...item, quantity: item.quantity + cartItem.quantity }
          : item
      );
    } else {
      updatedCart = [...existingCart, cartItem];
    }

    localStorage.setItem('shopnow-cart', JSON.stringify(updatedCart));
    
    // Show success animation
    setShowCartPopup(true);
    window.dispatchEvent(new Event('cartUpdated'));

    setTimeout(() => {
      setIsAddingToCart(false);
      setTimeout(() => setShowCartPopup(false), 2000);
    }, 1000);
  };

  const handleImageHover = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPosition({ x, y });
  };

  const incrementQuantity = () => setQuantity(prev => prev + 1);
  const decrementQuantity = () => setQuantity(prev => prev > 1 ? prev - 1 : 1);

  if (loading) {
    return (
      <div className="min-h-screen bg-light">
        <Header />
        <div className="pt-32 pb-16">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading product...</p>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-light">
        <Header />
        <div className="pt-32 pb-16">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <div className="empty-cart">
              <div className="empty-cart-icon">
                <i className="fas fa-exclamation-triangle"></i>
              </div>
              <h2 className="empty-cart-title">Product Not Found</h2>
              <p className="empty-cart-text">
                The product you're looking for doesn't exist.
              </p>
              <a href="/products" className="continue-shopping">
                <i className="fas fa-arrow-left"></i>
                Back to Products
              </a>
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
      
      {/* Cart Success Popup */}
      {showCartPopup && (
        <div className="cart-success-popup">
          <div className="popup-content">
            <div className="popup-icon">
              <i className="fas fa-check"></i>
            </div>
            <div className="popup-text">
              <p className="popup-title">Added to Cart!</p>
              <p className="popup-subtitle">{product.title}</p>
            </div>
            <button 
              onClick={() => setShowCartPopup(false)}
              className="popup-close"
            >
              <i className="fas fa-times"></i>
            </button>
          </div>
        </div>
      )}

      <main className="product-detail-main">
        <div className="max-width-container">
          {/* Breadcrumb */}
          <nav className="breadcrumb">
            <a href="/">Home</a>
            <i className="fas fa-chevron-right"></i>
            <a href="/products">Products</a>
            <i className="fas fa-chevron-right"></i>
            <a href={`/products?category=${product.category.toLowerCase()}`}>{product.category}</a>
            <i className="fas fa-chevron-right"></i>
            <span className="current">{product.title}</span>
          </nav>

          {/* Product Gallery and Info */}
          <div className="product-detail-layout">
            {/* Image Gallery */}
            <div className="product-gallery">
              <div 
                className="main-image-container"
                onMouseEnter={() => setShowZoom(true)}
                onMouseLeave={() => setShowZoom(false)}
                onMouseMove={handleImageHover}
              >
                <img
                  src={product.images?.[selectedImage] || product.image}
                  alt={product.title}
                  className="main-image"
                />
                {showZoom && (
                  <div 
                    className="zoom-overlay"
                    style={{
                      backgroundImage: `url(${product.images?.[selectedImage] || product.image})`,
                      backgroundPosition: `${zoomPosition.x}% ${zoomPosition.y}%`
                    }}
                  />
                )}
                {product.discount && (
                  <div className="discount-badge-large">
                    {product.discount} OFF
                  </div>
                )}
              </div>
              
              <div className="image-thumbnails">
                {(product.images || [product.image]).map((image, index) => (
                  <button
                    key={index}
                    className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                    onClick={() => setSelectedImage(index)}
                  >
                    <img src={image} alt={`${product.title} view ${index + 1}`} />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="product-info">
              <div className="product-header">
                <h1 className="product-title">{product.title}</h1>
                <div className="product-meta">
                  <span className="product-category">{product.category}</span>
                  <span className="product-sku">SKU: {product.sku}</span>
                </div>
                
                <div className="product-rating">
                  <div className="rating-stars">
                    {[...Array(5)].map((_, i) => (
                      <i 
                        key={i}
                        className={`fas fa-star ${i < Math.floor(product.rating) ? 'filled' : ''}`}
                      ></i>
                    ))}
                  </div>
                  <span className="rating-value">{product.rating}</span>
                  <span className="rating-count">({product.reviewCount} reviews)</span>
                  <a href="#reviews" className="write-review">Write a review</a>
                </div>
              </div>

              <div className="product-pricing">
                <div className="price-container">
                  <span className="current-price">{product.currentPrice}</span>
                  {product.originalPrice && (
                    <span className="original-price">{product.originalPrice}</span>
                  )}
                  {product.discount && (
                    <span className="discount-badge">Save {product.discount}</span>
                  )}
                </div>
                <div className="price-note">Inclusive of all taxes</div>
              </div>

              <div className="product-description">
                <p>{product.description}</p>
              </div>

              {/* Color Selection */}
              {product.colors && product.colors.length > 0 && (
                <div className="product-option">
                  <label className="option-label">Color:</label>
                  <div className="color-options">
                    {product.colors.map((color, index) => (
                      <button
                        key={index}
                        className={`color-option ${selectedColor === index ? 'selected' : ''}`}
                        onClick={() => setSelectedColor(index)}
                        style={{ backgroundColor: color.value }}
                        title={color.name}
                      >
                        {selectedColor === index && <i className="fas fa-check"></i>}
                      </button>
                    ))}
                  </div>
                  <span className="selected-color-name">{product.colors[selectedColor].name}</span>
                </div>
              )}

              {/* Size Selection */}
              {product.sizes && product.sizes.length > 0 && (
                <div className="product-option">
                  <label className="option-label">Size:</label>
                  <div className="size-options">
                    {product.sizes.map((size, index) => (
                      <button
                        key={index}
                        className={`size-option ${selectedSize === index ? 'selected' : ''}`}
                        onClick={() => setSelectedSize(index)}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Selection */}
              <div className="product-option">
                <label className="option-label">Quantity:</label>
                <div className="quantity-selector">
                  <button className="quantity-btn" onClick={decrementQuantity}>
                    <i className="fas fa-minus"></i>
                  </button>
                  <span className="quantity-display">{quantity}</span>
                  <button className="quantity-btn" onClick={incrementQuantity}>
                    <i className="fas fa-plus"></i>
                  </button>
                </div>
                <div className="stock-info">
                  {product.inStock ? (
                    <span className="in-stock">
                      <i className="fas fa-check"></i> 
                      {product.stockCount} items in stock
                    </span>
                  ) : (
                    <span className="out-of-stock">
                      <i className="fas fa-times"></i> Out of stock
                    </span>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="product-actions">
                <button 
                  className={`add-to-cart-btn ${isAddingToCart ? 'adding' : ''}`}
                  onClick={handleAddToCart}
                  disabled={!product.inStock || isAddingToCart}
                >
                  {isAddingToCart ? (
                    <>
                      <i className="fas fa-spinner fa-spin"></i>
                      Adding to Cart...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-shopping-cart"></i>
                      Add to Cart
                    </>
                  )}
                </button>
                
                <button className="buy-now-btn" disabled={!product.inStock}>
                  <i className="fas fa-bolt"></i>
                  Buy Now
                </button>
                
                <button className="wishlist-btn">
                  <i className="fas fa-heart"></i>
                </button>
              </div>

              {/* Product Features */}
              {product.features && (
                <div className="product-features">
                  <h3>Key Features:</h3>
                  <ul>
                    {product.features.map((feature, index) => (
                      <li key={index}>
                        <i className="fas fa-check"></i>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Delivery Info */}
              <div className="delivery-info">
                <div className="delivery-item">
                  <i className="fas fa-shipping-fast"></i>
                  <div>
                    <strong>Free Delivery</strong>
                    <span>All over Pakistan</span>
                  </div>
                </div>
                <div className="delivery-item">
                  <i className="fas fa-undo-alt"></i>
                  <div>
                    <strong>Easy Returns</strong>
                    <span>30-day return policy</span>
                  </div>
                </div>
                <div className="delivery-item">
                  <i className="fas fa-shield-alt"></i>
                  <div>
                    <strong>Warranty</strong>
                    <span>1 year manufacturer warranty</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Product Tabs */}
          <div className="product-tabs">
            <div className="tab-headers">
              <button 
                className={`tab-header ${activeTab === 'description' ? 'active' : ''}`}
                onClick={() => setActiveTab('description')}
              >
                Description
              </button>
              <button 
                className={`tab-header ${activeTab === 'specifications' ? 'active' : ''}`}
                onClick={() => setActiveTab('specifications')}
              >
                Specifications
              </button>
              <button 
                className={`tab-header ${activeTab === 'reviews' ? 'active' : ''}`}
                onClick={() => setActiveTab('reviews')}
              >
                Reviews ({product.reviewCount})
              </button>
            </div>

            <div className="tab-content">
              {activeTab === 'description' && (
                <div className="tab-panel">
                  <h3>Product Description</h3>
                  <p>{product.fullDescription || product.description}</p>
                  
                  <div className="feature-highlights">
                    <h4>Why You'll Love It:</h4>
                    <div className="highlights-grid">
                      <div className="highlight-item">
                        <i className="fas fa-award"></i>
                        <span>Premium Quality</span>
                      </div>
                      <div className="highlight-item">
                        <i className="fas fa-bolt"></i>
                        <span>High Performance</span>
                      </div>
                      <div className="highlight-item">
                        <i className="fas fa-shield-alt"></i>
                        <span>Durable & Reliable</span>
                      </div>
                      <div className="highlight-item">
                        <i className="fas fa-leaf"></i>
                        <span>Eco Friendly</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'specifications' && (
                <div className="tab-panel">
                  <h3>Technical Specifications</h3>
                  <div className="specifications-table">
                    {product.specifications && Object.entries(product.specifications).map(([key, value]) => (
                      <div key={key} className="spec-row">
                        <span className="spec-key">{key}</span>
                        <span className="spec-value">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

           
            </div>
          </div>

     
        </div>
      </main>

      <Footer />
    </div>
  );
}