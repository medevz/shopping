/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Heart, Star, ExternalLink } from 'lucide-react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { toggleWishlist, isInWishlist, registerClick } = useApp();
  const wishlisted = isInWishlist(product.id);

  const handleWishlistToggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await toggleWishlist(product.id);
    } catch (err: any) {
      alert(err.message || 'Please log in to add items to your wishlist!');
    }
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    registerClick(product.id);
    window.open(product.affiliate_link, '_blank', 'noopener,noreferrer');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-gray-100 bg-white/70 backdrop-blur-md p-3 shadow-md hover:shadow-xl dark:border-zinc-800/60 dark:bg-zinc-900/40 transition-shadow duration-300"
      id={`product-card-${product.id}`}
    >
      {/* Visual Image Block */}
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-gray-50 dark:bg-zinc-800/30">
        <Link to={`/product/${product.id}`} className="block h-full w-full">
          <img
            src={product.image_url}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
        </Link>

        {/* Absolute Badges */}
        <div className="absolute left-2.5 top-2.5 flex flex-col gap-1.5 z-10">
          {/* Discount badge */}
          {product.discount > 0 && (
            <span className="inline-flex items-center gap-0.5 rounded-lg bg-pink-500 px-2 py-1 text-[10px] font-extrabold tracking-wide text-white shadow-md shadow-pink-500/10">
              {product.discount}% OFF
            </span>
          )}
          {product.is_deal && (
            <span className="inline-flex items-center rounded-lg bg-amber-500 px-2 py-1 text-[10px] font-extrabold tracking-wide text-white shadow-md shadow-amber-500/10 uppercase">
              Hot Deal
            </span>
          )}
        </div>

        {/* Rating Overlay */}
        <div className="absolute left-2.5 bottom-2.5 flex items-center gap-1 rounded-lg bg-black/60 backdrop-blur-md px-2 py-0.5 text-[10px] font-bold text-white z-10">
          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
          <span>{product.rating.toFixed(1)}</span>
        </div>

        {/* Wishlist Button Overlay */}
        <button
          onClick={handleWishlistToggle}
          className={`absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-xl backdrop-blur-md transition-all duration-300 z-10 ${wishlisted ? 'bg-pink-500 text-white shadow-lg shadow-pink-500/20' : 'bg-black/40 text-gray-200 hover:bg-white hover:text-gray-900'}`}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart className={`h-4.5 w-4.5 ${wishlisted ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Details Block */}
      <div className="flex flex-1 flex-col pt-3 px-1">
        {/* Brand */}
        <Link 
          to={`/brand/${encodeURIComponent(product.brand)}`}
          className="text-[10px] font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400 hover:underline inline-block max-w-fit"
        >
          {product.brand}
        </Link>

        {/* Title */}
        <Link to={`/product/${product.id}`} className="mt-1.5 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
          <h3 className="line-clamp-2 text-sm font-bold text-gray-800 dark:text-zinc-200 min-h-[40px] leading-snug">
            {product.name}
          </h3>
        </Link>

        {/* Pricing Block */}
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-base font-extrabold text-gray-900 dark:text-white">
            ${product.offer_price.toFixed(2)}
          </span>
          {product.price > product.offer_price && (
            <span className="text-xs text-gray-400 line-through dark:text-zinc-500">
              ${product.price.toFixed(2)}
            </span>
          )}
        </div>

        {/* Action Button */}
        <div className="mt-4 grid grid-cols-2 gap-2">
          <Link
            to={`/product/${product.id}`}
            className="flex h-10 items-center justify-center rounded-xl border border-gray-200 bg-gray-50/50 text-xs font-bold text-gray-700 hover:bg-gray-100 hover:text-gray-900 dark:border-zinc-800 dark:bg-zinc-850 dark:text-zinc-300 dark:hover:bg-zinc-800 transition-all"
          >
            Details
          </Link>
          <button
            onClick={handleBuyNow}
            className="flex h-10 items-center justify-center gap-1 rounded-xl bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 text-xs font-bold text-white shadow-md hover:brightness-110 active:scale-95 transition-all"
          >
            <span>Buy Now</span>
            <ExternalLink className="h-3 w-3" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
