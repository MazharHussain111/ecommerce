// components/ProductCard/ProductCard.tsx
'use client';
import Link from 'next/link';
import './ProductCard.css';

interface ProductCardProps {
  product: {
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
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const cartItem = {
      id: product.id,
      title: product.title,
      image: product.image,
      currentPrice: product.currentPrice,
      originalPrice: product.originalPrice,
      quantity: 1,
      category: product.category
    };

    const existingCart = JSON.parse(localStorage.getItem('shopnow-cart') || '[]');
    const existingItemIndex = existingCart.findIndex((item: any) => item.id === cartItem.id);

    let updatedCart;
    if (existingItemIndex > -1) {
      updatedCart = existingCart.map((item: any, index: number) =>
        index === existingItemIndex 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      updatedCart = [...existingCart, cartItem];
    }

    localStorage.setItem('shopnow-cart', JSON.stringify(updatedCart));
    window.dispatchEvent(new Event('cartUpdated'));
    
    // Show quick feedback
    const button = e.currentTarget as HTMLButtonElement;
    const originalText = button.innerHTML;
    button.innerHTML = '<i class="fas fa-check"></i> Added!';
    button.classList.add('added');
    
    setTimeout(() => {
      button.innerHTML = originalText;
      button.classList.remove('added');
    }, 2000);
  };

  return (
    <Link href={`/products/${product.id}`} className="product-card-link">
      <div className="product-card">
        {/* Product Image */}
        <div className="product-image-container">
          <img src={product.image} alt={product.title} className="product-image" />
          
          {/* Badge */}
          {product.badge && (
            <div className={`product-badge ${product.badge.type}`}>
              {product.badge.text}
            </div>
          )}
          
          {/* Quick Actions */}
          <div className="product-actions">
            <button 
              className="action-btn wishlist-btn" 
              title="Add to Wishlist"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                // Add to wishlist logic here
              }}
            >
              <i className="far fa-heart"></i>
            </button>
            <button 
              className="action-btn quick-view-btn" 
              title="Quick View"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                // Quick view logic here
              }}
            >
              <i className="far fa-eye"></i>
            </button>
          </div>
        </div>

        {/* Product Info */}
        <div className="product-info">
          <span className="product-category">{product.category}</span>
          <h3 className="product-title">{product.title}</h3>
          
     

          {/* Pricing */}
          <div className="product-pricing">
            <span className="current-price">{product.currentPrice}</span>
       
          </div>

          {/* Add to Cart Button */}
          <button className="add-to-cart-btn" onClick={handleAddToCart}>
            <i className="fas fa-shopping-cart"></i>
            Add to Cart
          </button>
        </div>
      </div>
    </Link>
  );
}