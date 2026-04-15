import { Container } from '@/components/ui/container';
import { AnimatedSection, FadeIn } from '@/components/ui/animated-section';
import { Button } from '@/components/ui/button';
import { Phone, Mail, Users, Globe, Award, Heart } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-20">
      <div className="bg-gradient-to-r from-emerald-800 to-green-700 py-20">
        <Container>
          <AnimatedSection className="text-center">
            <span className="inline-block bg-white/10 text-emerald-300 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
              About Us
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              A Legacy of Purity, A Passion for Flavor
            </h1>
            <p className="text-emerald-100/80 text-lg max-w-3xl mx-auto">
              Canyon Greens is a leading name in the Indian spice market, known for supplying 
              high-quality, natural, and whole spices to clients across India and around the world.
            </p>
          </AnimatedSection>
        </Container>
      </div>

      <section className="py-20">
        <Container>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <div className="relative">
                <div className="aspect-video rounded-2xl overflow-hidden bg-gradient-to-br from-emerald-100 to-green-100 p-8">
                  <Image
                    src="https://canyongreens.in/wp-content/uploads/2025/04/abo-1.webp"
                    alt="About Canyon Greens"
                    fill
                    className="object-cover rounded-xl"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-6 max-w-xs">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="h-12 w-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                      <Award className="h-6 w-6 text-emerald-600" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">Since 2020</p>
                      <p className="text-sm text-gray-500">Serving India</p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>

            <AnimatedSection delay={0.2}>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Rooted in India&apos;s Rich Heritage
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Our journey began with a simple goal — to deliver pure, potent, and authentic 
                spices straight from the source to your shelf. Today, we stand proud as one of 
                the trusted spice exporters in India, with a growing presence in the wholesale 
                spices and bulk herbs segment.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                Headquartered under <strong>RD ORGANIC CIBO PVT LTD</strong>, Canyon Greens works 
                closely with local farmers, sustainable growers, and certified spice manufacturers 
                in India to ensure unmatched freshness and quality.
              </p>
              <div className="flex items-center gap-2 text-emerald-600">
                <Globe className="h-5 w-5" />
                <span>Headquartered in India, delivering flavor to the world.</span>
              </div>
            </AnimatedSection>
          </div>
        </Container>
      </section>

      <section className="py-20 bg-gradient-to-b from-white to-emerald-50/30">
        <Container>
          <div className="grid md:grid-cols-2 gap-12">
            <AnimatedSection className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-2xl p-8">
              <div className="h-14 w-14 bg-emerald-500 rounded-2xl flex items-center justify-center mb-6">
                <Heart className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To offer premium-grade, sustainably sourced Indian spices and herbs that elevate 
                culinary experiences, promote wellness, and empower ethical farming communities 
                across India.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.1} className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-8">
              <div className="h-14 w-14 bg-amber-500 rounded-2xl flex items-center justify-center mb-6">
                <Globe className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be a globally recognized natural spices brand, leading the way in natural 
                whole spices manufacturing in India, and shaping the future of healthy, flavorful living.
              </p>
            </AnimatedSection>
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <AnimatedSection className="text-center mb-12">
            <span className="inline-block bg-emerald-100 text-emerald-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
              Our Team
            </span>
            <h2 className="text-3xl font-bold text-gray-900">
              Driven by Passion, Backed by Expertise
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Shashwati Baranwal', role: 'Director and Founder', image: 'https://canyongreens.in/wp-content/uploads/2025/04/abo-2_970x.webp' },
              { name: 'Rabi Barnwal', role: 'Director', image: 'https://canyongreens.in/wp-content/uploads/2025/04/abo-2_970x.webp' },
              { name: 'Rahul Baranwal', role: 'Director', image: 'https://canyongreens.in/wp-content/uploads/2025/05/rahul.jpg' },
            ].map((member, i) => (
              <AnimatedSection key={member.name} delay={i * 0.1}>
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all group">
                  <div className="aspect-square relative bg-gradient-to-br from-emerald-50 to-green-50">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 text-center">
                    <h3 className="font-bold text-gray-900">{member.name}</h3>
                    <p className="text-emerald-600">{member.role}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 bg-gradient-to-r from-emerald-800 to-green-700">
        <Container>
          <AnimatedSection className="text-center">
            <h2 className="text-3xl font-bold text-white mb-6">
              Ready to Partner with Us?
            </h2>
            <p className="text-emerald-100/80 text-lg max-w-2xl mx-auto mb-8">
              Whether you&apos;re looking for bulk spices, khada masala for restaurants, or natural 
              spices wholesale for health-conscious brands, we are your one-stop solution.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button variant="secondary" size="lg">
                  <Phone className="h-5 w-5" />
                  Contact Us
                </Button>
              </Link>
              <Link href="/products">
                <Button variant="glass" size="lg">
                  Explore Products
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </Container>
      </section>
    </div>
  );
}
