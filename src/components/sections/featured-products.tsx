'use client';

import { Product } from '@/types';
import { ProductCard } from '@/components/ui/product-card';
import { AnimatedSection } from '@/components/ui/animated-section';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface FeaturedProductsProps {
  products: Product[];
}

export function FeaturedProducts({ products }: FeaturedProductsProps) {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-emerald-50/30">
      <Container>
        <AnimatedSection className="text-center mb-12">
          <span className="inline-block bg-emerald-100 text-emerald-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            Our Collection
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Explore Our Range of{' '}
            <span className="bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
              Premium Spices
            </span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            At Canyongreens, we bring you a wide selection of Indian spices, natural herbs, 
            and natural masalas sourced directly from trusted farms.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, i) => (
            <AnimatedSection key={product.id} delay={i * 0.1}>
              <ProductCard product={product} />
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.4} className="text-center mt-12">
          <Link href="/products">
            <Button variant="outline" size="lg">
              View All Products
              <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
        </AnimatedSection>
      </Container>
    </section>
  );
}
