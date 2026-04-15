export interface Product {
  id: number;
  name: string;
  slug: string;
  description: string;
  short_description: string;
  price: number;
  sale_price: number | null;
  sku: string;
  category_id: number;
  category_name?: string;
  category_slug?: string;
  image: string;
  images: string[];
  stock: number;
  weight: string;
  is_featured: boolean;
  is_active: boolean;
  created_at: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
  image: string;
  product_count?: number;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  image: string;
  rating: number;
  is_active: boolean;
}

export interface Blog {
  id: number;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  image: string;
  author: string;
  tags: string[];
  is_active: boolean;
  created_at: string;
}

export interface Feature {
  id: number;
  icon: string;
  title: string;
  description: string;
  display_order: number;
}

export interface Settings {
  site_name: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  gst: string;
  facebook: string;
  instagram: string;
}
