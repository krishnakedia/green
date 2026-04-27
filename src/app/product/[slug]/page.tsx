'use client';

import { useState, useEffect } from 'react';
import { Product } from '@/types';
import { Container } from '@/components/ui/container';
import { AnimatedSection, FadeIn } from '@/components/ui/animated-section';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { 
  ShoppingCart, Heart, Share2, Truck, Shield, RefreshCw, 
  ChevronRight, Minus, Plus, Check 
} from 'lucide-react';
import { useParams } from 'next/navigation';

export default function ProductDetailPage() {
  const params = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  async function fetchProduct() {
    setLoading(true);
    try {
      const [productRes, allProductsRes] = await Promise.all([
        fetch(`/api/products/${params.slug}`),
        fetch('/api/products')
      ]);
      
      const found = await productRes.json();
      setProduct(found || null);
      
      if (found) {
        const allProducts = await allProductsRes.json();
        const related = allProducts
          .filter((p: Product) => p.category_id === found.category_id && p.id !== found.id)
          .slice(0, 4);
        setRelatedProducts(related);
      }
    } catch (error) {
      console.error('Error fetching product:', error);
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchProduct();
  }, [params.slug]);

  const discount = product?.sale_price && product.price > 0
    ? Math.round(((product.price - product.sale_price) / product.price) * 100)
    : 0;

  if (loading) {
    return (
      <div className="min-h-screen pt-20">
        <Container className="py-12">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="aspect-square bg-gray-200 rounded-2xl animate-pulse" />
            <div className="space-y-4">
              <div className="h-4 bg-gray-200 rounded w-1/4 animate-pulse" />
              <div className="h-8 bg-gray-200 rounded w-3/4 animate-pulse" />
              <div className="h-6 bg-gray-200 rounded w-1/2 animate-pulse" />
            </div>
          </div>
        </Container>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <Link href="/products">
            <Button>Back to Products</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 bg-gradient-to-b from-white to-emerald-50/30">
      <Container className="py-12">
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <Link href="/" className="hover:text-emerald-600">Home</Link>
          <ChevronRight className="h-4 w-4" />
          <Link href="/products" className="hover:text-emerald-600">Products</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-gray-900">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <AnimatedSection>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-emerald-50 to-green-50 p-8 relative">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-contain"
                  priority
                />
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {discount > 0 && <Badge variant="sale">-{discount}%</Badge>}
                  {product.is_featured && <Badge variant="organic">Organic</Badge>}
                </div>
              </div>
              
              <div className="absolute top-4 right-4 flex flex-col gap-2">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <button
                    onClick={() => setLiked(!liked)}
                    className={`h-12 w-12 rounded-xl flex items-center justify-center shadow-lg transition-colors ${
                      liked ? 'bg-red-500 text-white' : 'bg-white text-gray-600'
                    }`}
                  >
                    <Heart className={`h-5 w-5 ${liked ? 'fill-current' : ''}`} />
                  </button>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <button
                    className="h-12 w-12 bg-white rounded-xl flex items-center justify-center shadow-lg text-gray-600 hover:text-emerald-600"
                  >
                    <Share2 className="h-5 w-5" />
                  </button>
                </motion.div>
              </div>
            </div>
          </AnimatedSection>

          <FadeIn delay={0.2}>
            <div>
              <span className="inline-block bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-medium mb-4">
                {product.category_name}
              </span>
              
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {product.name}
              </h1>

              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <span className="text-3xl font-bold text-emerald-600">
                    ₹{product.sale_price?.toFixed(2) || product.price.toFixed(2)}
                  </span>
                  {product.sale_price && (
                    <span className="text-xl text-gray-400 line-through">
                      ₹{product.price.toFixed(2)}
                    </span>
                  )}
                </div>
                <span className="text-gray-400">|</span>
                <span className="text-gray-600">{product.weight}</span>
              </div>

              <p className="text-gray-600 leading-relaxed mb-8">
                {product.description}
              </p>

              <div className="bg-emerald-50 rounded-xl p-4 mb-8">
                <div className="flex items-center gap-2 text-emerald-700 mb-2">
                  <Check className="h-5 w-5" />
                  <span className="font-medium">In Stock</span>
                </div>
                <p className="text-sm text-emerald-600">
                  {product.stock > 10 ? 'Ready to ship' : `Only ${product.stock} left`}
                </p>
              </div>

              <div className="flex items-center gap-4 mb-8">
                <span className="font-medium text-gray-700">Quantity:</span>
                <div className="flex items-center border border-gray-200 rounded-xl">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:bg-gray-100 transition-colors"
                  >
                    <Minus className="h-5 w-5" />
                  </button>
                  <span className="w-12 text-center font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="p-3 hover:bg-gray-100 transition-colors"
                  >
                    <Plus className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button
                  size="lg"
                  className="flex-1"
                  onClick={() => {
                    setAddedToCart(true);
                    setTimeout(() => setAddedToCart(false), 2000);
                  }}
                >
                  {addedToCart ? (
                    <>
                      <Check className="h-5 w-5" />
                      Added to Cart
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="h-5 w-5" />
                      Add to Cart
                    </>
                  )}
                </Button>
                <Button variant="outline" size="lg">
                  Buy Now
                </Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                  <Truck className="h-5 w-5 text-emerald-600" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Free Shipping</p>
                    <p className="text-xs text-gray-500">On orders above ₹500</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                  <Shield className="h-5 w-5 text-emerald-600" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Quality Assured</p>
                    <p className="text-xs text-gray-500">100% pure & natural</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                  <RefreshCw className="h-5 w-5 text-emerald-600" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Easy Returns</p>
                    <p className="text-xs text-gray-500">7 day return policy</p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>

        {relatedProducts.length > 0 && (
          <section>
            <AnimatedSection>
              <h2 className="text-2xl font-bold text-gray-900 mb-8">Related Products</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((p) => (
                  <Link key={p.id} href={`/product/${p.slug}`}>
                    <motion.div
                      initial={{ y: 0 }}
                      whileHover={{ y: -8 }}
                      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all"
                    >
                      <div className="aspect-square relative bg-gradient-to-br from-emerald-50 to-green-50 p-4">
                        <Image
                          src={p.image}
                          alt={p.name}
                          fill
                          className="object-contain"
                        />
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold text-gray-900 line-clamp-1">{p.name}</h3>
                        <p className="text-emerald-600 font-bold">
                          ₹{p.sale_price?.toFixed(2) || p.price.toFixed(2)}
                        </p>
                      </div>
                    </motion.div>
                  </Link>
                ))}
              </div>
            </AnimatedSection>
          </section>
        )}
      </Container>
    </div>
  );
}
