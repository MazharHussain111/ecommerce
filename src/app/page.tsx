// app/page.tsx
import Header from '../components/Header/Header';
import Banner from '../components/Banner/Banner';
import Footer from '../components/Footer/Footer';
import ProductCard from '../components/ProductCard/ProductCard';
import { dataService } from './services/dataService';
import { Product, Service } from './types';

export default function Home() {
  // Fetch data from data service
  const featuredProducts = dataService.getFeaturedProducts();
  const earbudsProducts = dataService.getEarbudsProducts();
  const watchesProducts = dataService.getWatchesProducts();
  const services = dataService.getServices();
  const handpickedProducts = featuredProducts.slice(0, 3);

  return (
    <div className="min-h-screen bg-light">
      <Header />
      <Banner />
      
      {/* Handpicked Products Section */}
      <section className="handpicked-section">
        <div className="max-w-7xl mx-auto px-4">
          <div className="handpicked-header">
            <h2 className="handpicked-title">Handfree For You</h2>
            <p className="handpicked-subtitle">
              Carefully selected products that match your style and preferences
            </p>
          </div>

          <div className="handpicked-grid">
            {handpickedProducts.map((product: Product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="handpicked-center">
            <a href="/products" className="handpicked-button">
              <span>Show All Products</span>
              <i className="fas fa-arrow-right"></i>
            </a>
          </div>
        </div>
      </section>

      {/* Earbuds Section */}
      <section className="category-section earbuds-section">
        <div className="max-w-7xl mx-auto px-4">
          <div className="category-header">
            <h2 className="category-title">Premium Earbuds</h2>
            <p className="category-subtitle">
              Experience crystal clear sound with our premium wireless earbuds collection
            </p>
          </div>

          <div className="category-grid">
            {earbudsProducts.map((product: Product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="category-center">
            <a href="/products?category=earbuds" className="category-button">
              <span>View All Earbuds</span>
              <i className="fas fa-arrow-right"></i>
            </a>
          </div>
        </div>
      </section>

      {/* Watches Section */}
      <section className="category-section watches-section">
        <div className="max-w-7xl mx-auto px-4">
          <div className="category-header">
            <h2 className="category-title">Smart Watches</h2>
            <p className="category-subtitle">
              Stay connected and track your fitness with our smartwatch collection
            </p>
          </div>

          <div className="category-grid">
            {watchesProducts.map((product: Product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="category-center">
            <a href="/products?category=watches" className="category-button">
              <span>View All Watches</span>
              <i className="fas fa-arrow-right"></i>
            </a>
          </div>
        </div>
      </section>



      <Footer />
    </div>
  );
}