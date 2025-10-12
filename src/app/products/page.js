// app/products/page.js
'use client';
import { useState, useEffect, useMemo } from 'react';

import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import ProductCard from '../../components/ProductCard/ProductCard';
import { dataService } from '../../app/services/dataService';
import './product.css';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('default');
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [visibleCount, setVisibleCount] = useState(12);

  const [filters, setFilters] = useState({
    categories: [],
    priceRange: [0, 50000],
    brands: [],
    ratings: [],
    inStock: false
  });

  // Extract filter options from products
  const filterOptions = useMemo(() => {
    const categories = [...new Set(products.map(p => p.category))];
    const brands = [...new Set(products.map(p => p.brand || 'Unknown'))];
    const prices = products.map(p => parseFloat(p.currentPrice.replace(/[^0-9.]/g, '')));
    const maxPrice = Math.ceil(Math.max(...prices, 50000) / 1000) * 1000;
    
    return {
      categories,
      brands,
      maxPrice: Math.min(maxPrice, 100000)
    };
  }, [products]);

  // Load products
  useEffect(() => {
    const loadProducts = async () => {
      try {
        const allProducts = dataService.getAllProducts();
        setProducts(allProducts);
        setFilteredProducts(allProducts);
      } catch (error) {
        console.error('Error loading products:', error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  // Apply filters and sorting
  useEffect(() => {
    let result = [...products];

    // Category filter
    if (filters.categories.length > 0) {
      result = result.filter(product => 
        filters.categories.includes(product.category)
      );
    }

    // Price filter
    result = result.filter(product => {
      const price = parseFloat(product.currentPrice.replace(/[^0-9.]/g, ''));
      return price >= filters.priceRange[0] && price <= filters.priceRange[1];
    });

    // Brand filter
    if (filters.brands.length > 0) {
      result = result.filter(product => 
        filters.brands.includes(product.brand || 'Unknown')
      );
    }

    // Rating filter
    if (filters.ratings.length > 0) {
      result = result.filter(product =>
        filters.ratings.some(rating => Math.floor(product.rating) === rating)
      );
    }

    // Stock filter
    if (filters.inStock) {
      result = result.filter(product => product.inStock);
    }

    // Sorting
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => {
          const priceA = parseFloat(a.currentPrice.replace(/[^0-9.]/g, ''));
          const priceB = parseFloat(b.currentPrice.replace(/[^0-9.]/g, ''));
          return priceA - priceB;
        });
        break;
      case 'price-high':
        result.sort((a, b) => {
          const priceA = parseFloat(a.currentPrice.replace(/[^0-9.]/g, ''));
          const priceB = parseFloat(b.currentPrice.replace(/[^0-9.]/g, ''));
          return priceB - priceA;
        });
        break;
      case 'name':
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        // Default sorting (by ID or as they come)
        break;
    }

    setFilteredProducts(result);
    setVisibleCount(12);
  }, [products, filters, sortBy]);

  // Filter handlers
  const handleCategoryToggle = (category) => {
    setFilters(prev => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter(c => c !== category)
        : [...prev.categories, category]
    }));
  };

  const handleBrandToggle = (brand) => {
    setFilters(prev => ({
      ...prev,
      brands: prev.brands.includes(brand)
        ? prev.brands.filter(b => b !== brand)
        : [...prev.brands, brand]
    }));
  };

  const handleRatingToggle = (rating) => {
    setFilters(prev => ({
      ...prev,
      ratings: prev.ratings.includes(rating)
        ? prev.ratings.filter(r => r !== rating)
        : [...prev.ratings, rating]
    }));
  };

  const handlePriceRangeChange = (min, max) => {
    setFilters(prev => ({
      ...prev,
      priceRange: [min, max]
    }));
  };

  const handleStockToggle = () => {
    setFilters(prev => ({
      ...prev,
      inStock: !prev.inStock
    }));
  };

  const clearAllFilters = () => {
    setFilters({
      categories: [],
      priceRange: [0, filterOptions.maxPrice],
      brands: [],
      ratings: [],
      inStock: false
    });
  };

  const loadMore = () => {
    setVisibleCount(prev => prev + 12);
  };

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;

  if (loading) {
    return (
      <div className="min-h-screen bg-light">
        <Header />
        <div className="pt-32 pb-16">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading products...</p>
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
      
      <main className="products-page">
        <div className="products-container">
          {/* Page Header */}
          <div className="products-header">
            <h1 className="products-title">All Products</h1>
            <p className="products-subtitle">
              Discover our complete collection of premium products with amazing deals and discounts
            </p>
          </div>

          <div className="products-content">
            {/* Desktop Filters Sidebar */}
            <aside className="filters-sidebar">
              <div className="filters-header">
                <h2 className="filters-title">Filters</h2>
                <button className="clear-filters" onClick={clearAllFilters}>
                  Clear All
                </button>
              </div>

              {/* Categories Filter */}
              <div className="filter-section">
                <h3 className="filter-title">Categories</h3>
                <div className="filter-options">
                  {filterOptions.categories.map(category => (
                    <div
                      key={category}
                      className="filter-option"
                      onClick={() => handleCategoryToggle(category)}
                    >
                      <div className={`filter-checkbox ${filters.categories.includes(category) ? 'checked' : ''}`} />
                      <span className="filter-label">{category}</span>
                      <span className="filter-count">
                        {products.filter(p => p.category === category).length}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="filter-section">
                <h3 className="filter-title">Price Range</h3>
                <div className="price-range">
                  <div className="price-inputs">
                    <div className="price-input-group">
                      <label className="price-label">Min</label>
                      <input
                        type="number"
                        className="price-input"
                        value={filters.priceRange[0]}
                        onChange={(e) => handlePriceRangeChange(Number(e.target.value), filters.priceRange[1])}
                        min="0"
                        max={filterOptions.maxPrice}
                      />
                    </div>
                    <div className="price-input-group">
                      <label className="price-label">Max</label>
                      <input
                        type="number"
                        className="price-input"
                        value={filters.priceRange[1]}
                        onChange={(e) => handlePriceRangeChange(filters.priceRange[0], Number(e.target.value))}
                        min="0"
                        max={filterOptions.maxPrice}
                      />
                    </div>
                  </div>
                  <div className="price-values">
                    <span className="price-min">₨ {filters.priceRange[0].toLocaleString()}</span>
                    <span className="price-max">₨ {filters.priceRange[1].toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Brands Filter */}
              <div className="filter-section">
                <h3 className="filter-title">Brands</h3>
                <div className="filter-options">
                  {filterOptions.brands.map(brand => (
                    <div
                      key={brand}
                      className="filter-option"
                      onClick={() => handleBrandToggle(brand)}
                    >
                      <div className={`filter-checkbox ${filters.brands.includes(brand) ? 'checked' : ''}`} />
                      <span className="filter-label">{brand}</span>
                      <span className="filter-count">
                        {products.filter(p => (p.brand || 'Unknown') === brand).length}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Rating Filter */}
              <div className="filter-section">
                <h3 className="filter-title">Customer Rating</h3>
                <div className="filter-options">
                  {[4, 3, 2, 1].map(rating => (
                    <div
                      key={rating}
                      className="filter-option"
                      onClick={() => handleRatingToggle(rating)}
                    >
                      <div className={`filter-checkbox ${filters.ratings.includes(rating) ? 'checked' : ''}`} />
                      <span className="filter-label">
                        {rating} Star{rating > 1 ? 's' : ''} & Up
                      </span>
                      <span className="filter-count">
                        {products.filter(p => Math.floor(p.rating) >= rating).length}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stock Filter */}
              <div className="filter-section">
                <div className="filter-option" onClick={handleStockToggle}>
                  <div className={`filter-checkbox ${filters.inStock ? 'checked' : ''}`} />
                  <span className="filter-label">In Stock Only</span>
                </div>
              </div>
            </aside>

            {/* Products Main Content */}
            <div className="products-main">
              {/* Toolbar */}
              <div className="products-toolbar">
                <div className="results-count">
                  Showing {Math.min(visibleCount, filteredProducts.length)} of {filteredProducts.length} products
                </div>
                
                <div className="sort-options">
                  <span className="sort-label">Sort by:</span>
                  <select 
                    className="sort-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="default">Default</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="name">Name</option>
                    <option value="rating">Rating</option>
                  </select>
                </div>

                <div className="view-options">
                  <button 
                    className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                    onClick={() => setViewMode('grid')}
                    title="Grid View"
                  >
                    <i className="fas fa-th"></i>
                  </button>
                  <button 
                    className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                    onClick={() => setViewMode('list')}
                    title="List View"
                  >
                    <i className="fas fa-list"></i>
                  </button>
                </div>

                {/* Mobile Filters Button */}
                <button 
                  className="mobile-filters-btn"
                  onClick={() => setShowMobileFilters(true)}
                >
                  <i className="fas fa-filter"></i>
                  Filters
                </button>
              </div>

              {/* Products Grid */}
              {filteredProducts.length > 0 ? (
                <>
                  <div className={`products-grid ${viewMode === 'list' ? 'list-view' : ''}`}>
                    {visibleProducts.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>

                  {/* Load More Button */}
                  {hasMore && (
                    <div className="load-more">
                      <button className="load-more-btn" onClick={loadMore}>
                        <i className="fas fa-plus"></i>
                        Load More Products
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="no-results">
                  <div className="no-results-icon">
                    <i className="fas fa-search"></i>
                  </div>
                  <h2 className="no-results-title">No Products Found</h2>
                  <p className="no-results-text">
                    Try adjusting your filters or search terms to find what you&apos;re looking for.
                  </p>
                  <button className="load-more-btn" onClick={clearAllFilters}>
                    <i className="fas fa-refresh"></i>
                    Reset Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Filters Overlay */}
      <div className={`mobile-filters-overlay ${showMobileFilters ? 'active' : ''}`}>
        <div className={`mobile-filters-sidebar ${showMobileFilters ? 'active' : ''}`}>
          <div className="mobile-filters-header">
            <h2>Filters</h2>
            <button 
              className="mobile-filters-close"
              onClick={() => setShowMobileFilters(false)}
            >
              <i className="fas fa-times"></i>
            </button>
          </div>
          
          {/* Mobile filters content - simplified version */}
          <div className="filter-section">
            <h3 className="filter-title">Categories</h3>
            <div className="filter-options">
              {filterOptions.categories.map(category => (
                <div
                  key={category}
                  className="filter-option"
                  onClick={() => handleCategoryToggle(category)}
                >
                  <div className={`filter-checkbox ${filters.categories.includes(category) ? 'checked' : ''}`} />
                  <span className="filter-label">{category}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="filter-section">
            <h3 className="filter-title">Price Range</h3>
            <div className="price-range">
              <div className="price-inputs">
                <div className="price-input-group">
                  <label className="price-label">Min</label>
                  <input
                    type="number"
                    className="price-input"
                    value={filters.priceRange[0]}
                    onChange={(e) => handlePriceRangeChange(Number(e.target.value), filters.priceRange[1])}
                  />
                </div>
                <div className="price-input-group">
                  <label className="price-label">Max</label>
                  <input
                    type="number"
                    className="price-input"
                    value={filters.priceRange[1]}
                    onChange={(e) => handlePriceRangeChange(filters.priceRange[0], Number(e.target.value))}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="filter-section">
            <div className="filter-option" onClick={handleStockToggle}>
              <div className={`filter-checkbox ${filters.inStock ? 'checked' : ''}`} />
              <span className="filter-label">In Stock Only</span>
            </div>
          </div>

          <button className="load-more-btn" style={{width: '100%', marginTop: '2rem'}} onClick={clearAllFilters}>
            <i className="fas fa-refresh"></i>
            Clear All Filters
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
}