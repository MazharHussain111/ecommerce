// services/dataService.ts
import { AppData, BannerData, Product, Service } from '../types';

// Import the JSON data
import appData from '../data/data.json';

// Helper function to safely cast the JSON data
const transformProductData = (data: any): AppData => {
  return {
    ...data,
    products: {
      ...data.products,
      featured: data.products.featured.map((product: any) => ({
        ...product,
        specifications: product.specifications || {},
        images: product.images || [product.image],
        colors: product.colors || [],
        sizes: product.sizes || [],
        features: product.features || [],
        tags: product.tags || []
      })),
      earbuds: data.products.earbuds.map((product: any) => ({
        ...product,
        specifications: product.specifications || {},
        images: product.images || [product.image],
        colors: product.colors || [],
        sizes: product.sizes || [],
        features: product.features || [],
        tags: product.tags || []
      })),
      watches: data.products.watches.map((product: any) => ({
        ...product,
        specifications: product.specifications || {},
        images: product.images || [product.image],
        colors: product.colors || [],
        sizes: product.sizes || [],
        features: product.features || [],
        tags: product.tags || []
      })),
      all: data.products.all.map((product: any) => ({
        ...product,
        specifications: product.specifications || {},
        images: product.images || [product.image],
        colors: product.colors || [],
        sizes: product.sizes || [],
        features: product.features || [],
        tags: product.tags || []
      }))
    }
  };
};

export class DataService {
  private static instance: DataService;
  private data: AppData;

  private constructor() {
    this.data = transformProductData(appData);
  }

  public static getInstance(): DataService {
    if (!DataService.instance) {
      DataService.instance = new DataService();
    }
    return DataService.instance;
  }

  // Banner Data
  getBannerData(): BannerData[] {
    return this.data.bannerData;
  }

  getBannerById(id: number): BannerData | undefined {
    return this.data.bannerData.find(banner => banner.id === id);
  }

  // Products Data
  getFeaturedProducts(): Product[] {
    return this.data.products.featured;
  }

  getEarbudsProducts(): Product[] {
    return this.data.products.earbuds;
  }

  getWatchesProducts(): Product[] {
    return this.data.products.watches;
  }

  getAllProducts(): Product[] {
    return this.data.products.all;
  }

  getProductById(id: number): Product | undefined {
    return this.data.products.all.find(product => product.id === id);
  }

  getProductsByCategory(category: string): Product[] {
    return this.data.products.all.filter(product => 
      product.category.toLowerCase().includes(category.toLowerCase())
    );
  }

  // Services Data
  getServices(): Service[] {
    return this.data.services;
  }

  // Navigation Data
  getMainNavigationLinks() {
    return this.data.navigation.mainLinks;
  }

  getFooterNavigationLinks() {
    return this.data.navigation.footerLinks;
  }

  // Search Products
  searchProducts(query: string): Product[] {
    const searchTerm = query.toLowerCase();
    return this.data.products.all.filter(product =>
      product.title.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm)
    );
  }
}

export const dataService = DataService.getInstance();