'use client';

import { Feature } from '@/types';
import { AnimatedSection } from '@/components/ui/animated-section';
import { Container } from '@/components/ui/container';
import { Leaf, Sprout, Flame, Heart, Package, Star } from 'lucide-react';

interface FeaturesSectionProps {
  features: Feature[];
}

const iconMap: Record<string, React.ReactNode> = {
  leaf: <Leaf className="h-6 w-6" />,
  sprout: <Sprout className="h-6 w-6" />,
  flame: <Flame className="h-6 w-6" />,
  heart: <Heart className="h-6 w-6" />,
  package: <Package className="h-6 w-6" />,
  star: <Star className="h-6 w-6" />,
};

export function FeaturesSection({ features }: FeaturesSectionProps) {
  return (
    <section className="py-20 bg-white">
      <Container>
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block bg-emerald-100 text-emerald-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Your Trusted Natural & Authentic{' '}
            <span className="bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
              Spices Brand
            </span>
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <AnimatedSection key={feature.id} delay={i * 0.1}>
              <div className="group bg-gradient-to-br from-emerald-50 to-green-50 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className="h-14 w-14 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
                  {iconMap[feature.icon] || <Leaf className="h-6 w-6" />}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </Container>
    </section>
  );
}
