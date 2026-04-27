'use client';

import { cn } from '@/lib/utils';
import { Product } from '@/types';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart, Heart } from 'lucide-react';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [liked, setLiked] = useState(false);

  const discount = product.sale_price && product.price > 0
    ? Math.round(((product.price - product.sale_price) / product.price) * 100)
    : 0;

  return (
    <motion.div
      className={cn(
        'group relative rounded-2xl bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500',
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -8 }}
    >
      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-emerald-50 to-green-50 p-6">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className={cn(
              'object-contain transition-transform duration-700',
              isHovered && 'scale-110'
            )}
          />
          
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {discount > 0 && <Badge variant="sale">-{discount}%</Badge>}
            {product.is_featured && <Badge variant="organic">Organic</Badge>}
          </div>

          <motion.div
            className="absolute top-3 right-3"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <button
              onClick={(e) => {
                e.preventDefault();
                setLiked(!liked);
              }}
              className={cn(
                'rounded-full p-2 shadow-lg transition-all',
                liked ? 'bg-red-500 text-white' : 'bg-white/90 backdrop-blur-sm text-gray-600 hover:text-red-500'
              )}
            >
              <Heart className={cn('h-5 w-5', liked && 'fill-current')} />
            </button>
          </motion.div>
        </div>

        <div className="p-4">
          <p className="text-xs font-medium text-emerald-600 uppercase tracking-wider mb-1">
            {product.category_name}
          </p>
          <h3 className="font-semibold text-gray-900 line-clamp-2 mb-2 group-hover:text-emerald-600 transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-gray-500 line-clamp-2 mb-3">
            {product.short_description}
          </p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-gray-900">
                ₹{product.sale_price?.toFixed(2) || product.price.toFixed(2)}
              </span>
              {product.sale_price && (
                <span className="text-sm text-gray-400 line-through">
                  ₹{product.price.toFixed(2)}
                </span>
              )}
            </div>
            <span className="text-xs text-gray-400">{product.weight}</span>
          </div>
        </div>
      </Link>

      <motion.div
        className="absolute bottom-0 left-0 right-0 p-4 pt-0"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
        transition={{ duration: 0.3 }}
      >
        <button className="w-full h-11 bg-gradient-to-r from-emerald-600 to-green-600 text-white rounded-xl font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-emerald-500/30 transition-all">
          <ShoppingCart className="h-5 w-5" />
          Add to Cart
        </button>
      </motion.div>
    </motion.div>
  );
}
