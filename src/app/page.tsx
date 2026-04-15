import { Hero } from '@/components/sections/hero';
import { FeaturedProducts } from '@/components/sections/featured-products';
import { TestimonialsSection } from '@/components/sections/testimonials';
import { FeaturesSection } from '@/components/sections/features';
import { BlogSection } from '@/components/sections/blog-section';
import { CTASection } from '@/components/sections/cta-section';

async function getData() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  
  try {
    const [productsRes, testimonialsRes, settingsRes, blogsRes] = await Promise.all([
      fetch(`${baseUrl}/api/products?featured=true&limit=8`, { cache: 'no-store' }),
      fetch(`${baseUrl}/api/testimonials`, { cache: 'no-store' }),
      fetch(`${baseUrl}/api/settings`, { cache: 'no-store' }),
      fetch(`${baseUrl}/api/blogs`, { cache: 'no-store' }),
    ]);

    const products = await productsRes.json();
    const testimonials = await testimonialsRes.json();
    const settings = await settingsRes.json();
    const blogs = await blogsRes.json();

    return { products, testimonials, features: settings.features || [], blogs };
  } catch (error) {
    console.error('Error fetching data:', error);
    return { products: [], testimonials: [], features: [], blogs: [] };
  }
}

export default async function HomePage() {
  const { products, testimonials, features, blogs } = await getData();

  return (
    <>
      <Hero />
      <FeaturesSection features={features} />
      <FeaturedProducts products={products} />
      <TestimonialsSection testimonials={testimonials} />
      <BlogSection blogs={blogs} />
      <CTASection />
    </>
  );
}
