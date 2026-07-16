/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/ProductCard';
import { 
  Heart, 
  Star, 
  ExternalLink, 
  ArrowLeft, 
  ShoppingBag, 
  ShieldCheck, 
  Truck, 
  RefreshCw,
  Facebook,
  Twitter,
  Instagram,
  Info
} from 'lucide-react';
import { motion } from 'motion/react';

export const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products, toggleWishlist, isInWishlist, registerClick } = useApp();
  
  const [activeImage, setActiveImage] = useState<string>('');

  const product = useMemo(() => {
    return products.find((p) => p.id === id);
  }, [products, id]);

  useEffect(() => {
    if (product) {
      setActiveImage(product.image_url);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product]);

  // Parse specifications safely
  const parsedSpecs = useMemo(() => {
    if (!product || !product.specifications) return [];
    try {
      const parsed = JSON.parse(product.specifications);
      if (Array.isArray(parsed)) {
        return parsed as { name: string; value: string }[];
      }
    } catch (e) {
      // Fallback: If not JSON, split by commas and colons
      const lines = product.specifications.split(',');
      return lines.map((l) => {
        const parts = l.split(':');
        return {
          name: parts[0]?.trim() || 'Detail',
          value: parts[1]?.trim() || l,
        };
      });
    }
    return [];
  }, [product]);

  // Related Products
  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter((p) => p.category_id === product.category_id && p.id !== product.id)
      .slice(0, 4);
  }, [products, product]);

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 text-center">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Product Not Found</h2>
        <p className="text-gray-500 mt-2 text-sm">The product you are trying to view does not exist or has been removed.</p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Link>
      </div>
    );
  }

  const wishlisted = isInWishlist(product.id);

  const handleWishlistToggle = async () => {
    try {
      await toggleWishlist(product.id);
    } catch (err: any) {
      alert(err.message || 'Failed to update wishlist. Please try again.');
    }
  };

  const handleBuyNow = () => {
    registerClick(product.id);
    window.open(product.affiliate_link, '_blank', 'noopener,noreferrer');
  };

  // Mock Thumbnails for Gallery
  const mockThumbs = [
    product.image_url,
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=150&q=80',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=150&q=80',
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-12" id={`details-page-${product.id}`}>
      
      {/* Back button */}
      <div>
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Catalog
        </button>
      </div>

      {/* Main product card details */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        
        {/* Left Column: Gallery / Images */}
        <div className="space-y-4">
          <div className="relative aspect-square w-full overflow-hidden rounded-3xl border border-gray-100 bg-white dark:border-zinc-800 dark:bg-zinc-900/60 p-4 flex items-center justify-center shadow-lg">
            
            {/* Main Image */}
            <img
              src={activeImage || product.image_url}
              alt={product.name}
              className="h-full max-h-[480px] object-contain rounded-2xl transition-transform duration-500 hover:scale-105"
              referrerPolicy="no-referrer"
            />

            {/* Badges Overlay */}
            <div className="absolute left-6 top-6 flex flex-col gap-2">
              {product.discount > 0 && (
                <span className="inline-flex items-center rounded-xl bg-pink-500 px-3 py-1.5 text-xs font-black tracking-wide text-white shadow-lg">
                  {product.discount}% OFF SPECIAL
                </span>
              )}
              {product.is_deal && (
                <span className="inline-flex items-center rounded-xl bg-amber-500 px-3 py-1.5 text-xs font-black tracking-wide text-white shadow-lg">
                  Flash Deal
                </span>
              )}
            </div>

            {/* Wishlist floating button */}
            <button
              onClick={handleWishlistToggle}
              className={`absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-2xl backdrop-blur-md shadow-md transition-all duration-300 ${wishlisted ? 'bg-pink-500 text-white' : 'bg-black/30 text-gray-100 hover:bg-white hover:text-gray-900'}`}
              aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <Heart className={`h-5 w-5 ${wishlisted ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Miniature Thumbnails Gallery */}
          <div className="flex gap-3">
            {mockThumbs.map((thumb, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(thumb)}
                className={`h-16 w-16 overflow-hidden rounded-xl border-2 bg-white p-1 transition-all ${activeImage === thumb ? 'border-indigo-600 scale-105 shadow-md' : 'border-gray-100 hover:border-indigo-300'}`}
              >
                <img src={thumb} alt="Mini-thumb" className="h-full w-full object-cover rounded-lg" referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Descriptions & CTAs */}
        <div className="flex flex-col gap-6">
          <div className="space-y-2">
            {/* Brand */}
            <Link 
              to={`/brand/${encodeURIComponent(product.brand)}`}
              className="inline-block text-xs font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              {product.brand}
            </Link>
            <h1 className="text-3xl font-black tracking-tight text-gray-900 dark:text-white leading-tight">
              {product.name}
            </h1>

            {/* Stars & rating review mock */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, idx) => (
                  <Star
                    key={idx}
                    className={`h-4.5 w-4.5 ${idx < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-200 dark:text-zinc-700'}`}
                  />
                ))}
              </div>
              <span className="text-sm font-bold text-gray-900 dark:text-white">{product.rating.toFixed(1)} Rating</span>
              <span className="text-xs text-gray-400 dark:text-zinc-500">•</span>
              <span className="text-xs text-gray-400 dark:text-zinc-500 font-medium">100% Certified Affiliate link</span>
            </div>
          </div>

          <hr className="border-gray-100 dark:border-zinc-800" />

          {/* Price Block */}
          <div className="space-y-1">
            <p className="text-xs font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-wider">Offer Price</p>
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-gray-950 dark:text-white">
                ${product.offer_price.toFixed(2)}
              </span>
              {product.price > product.offer_price && (
                <>
                  <span className="text-lg text-gray-400 line-through dark:text-zinc-500">
                    ${product.price.toFixed(2)}
                  </span>
                  <span className="text-sm font-extrabold text-emerald-600">
                    Save ${(product.price - product.offer_price).toFixed(2)} ({product.discount}% Off)
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleBuyNow}
              className="flex-1 flex h-14 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 text-base font-bold text-white shadow-lg hover:brightness-110 active:scale-95 transition-all"
            >
              <span>Buy From Partner Store</span>
              <ExternalLink className="h-5 w-5" />
            </button>
            <button
              onClick={handleWishlistToggle}
              className={`flex h-14 px-6 items-center justify-center gap-2 rounded-2xl border transition-all ${wishlisted ? 'bg-pink-50 border-pink-200 text-pink-600 dark:bg-pink-950/20 dark:border-pink-900/30' : 'border-gray-200 hover:bg-gray-50 dark:border-zinc-800 dark:hover:bg-zinc-800 text-gray-700 dark:text-zinc-300'}`}
            >
              <Heart className={`h-5 w-5 ${wishlisted ? 'fill-current' : ''}`} />
              <span>{wishlisted ? 'Saved' : 'Wishlist'}</span>
            </button>
          </div>

          {/* Highlight badges */}
          <div className="grid grid-cols-3 gap-3 pt-2">
            <div className="flex flex-col items-center justify-center p-3 rounded-2xl border border-gray-100 bg-gray-50/50 text-center dark:border-zinc-800/60 dark:bg-zinc-900/40">
              <Truck className="h-5 w-5 text-indigo-500 mb-1" />
              <span className="text-[10px] font-bold text-gray-900 dark:text-white">Fast Delivery</span>
              <span className="text-[9px] text-gray-400 dark:text-zinc-500">Redirect fulfillment</span>
            </div>
            <div className="flex flex-col items-center justify-center p-3 rounded-2xl border border-gray-100 bg-gray-50/50 text-center dark:border-zinc-800/60 dark:bg-zinc-900/40">
              <ShieldCheck className="h-5 w-5 text-emerald-500 mb-1" />
              <span className="text-[10px] font-bold text-gray-900 dark:text-white">Secure Link</span>
              <span className="text-[9px] text-gray-400 dark:text-zinc-500">100% verified URLs</span>
            </div>
            <div className="flex flex-col items-center justify-center p-3 rounded-2xl border border-gray-100 bg-gray-50/50 text-center dark:border-zinc-800/60 dark:bg-zinc-900/40">
              <RefreshCw className="h-5 w-5 text-pink-500 mb-1" />
              <span className="text-[10px] font-bold text-gray-900 dark:text-white">Top Brands</span>
              <span className="text-[9px] text-gray-400 dark:text-zinc-500">Trusted distributors</span>
            </div>
          </div>

          <hr className="border-gray-100 dark:border-zinc-800" />

          {/* Description */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white">Product Description</h3>
            <p className="text-sm text-gray-600 dark:text-zinc-400 leading-relaxed font-medium">
              {product.description}
            </p>
          </div>

          {/* Specifications key-values */}
          {parsedSpecs.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-1.5">
                <Info className="h-4.5 w-4.5 text-indigo-500" />
                Technical Specifications
              </h3>
              <div className="rounded-2xl border border-gray-100 bg-gray-50/30 overflow-hidden dark:border-zinc-800 dark:bg-zinc-900/20">
                <table className="w-full text-left text-xs border-collapse">
                  <tbody>
                    {parsedSpecs.map((spec, idx) => (
                      <tr 
                        key={idx}
                        className="border-b border-gray-100 dark:border-zinc-800/50 last:border-0 hover:bg-gray-100/50 dark:hover:bg-zinc-850/30 transition-colors"
                      >
                        <td className="p-3 font-bold text-gray-500 dark:text-zinc-400 w-1/3 border-r border-gray-100 dark:border-zinc-800/50 bg-gray-50/50 dark:bg-zinc-900/40">
                          {spec.name}
                        </td>
                        <td className="p-3 font-semibold text-gray-800 dark:text-zinc-300">
                          {spec.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Bottom Column: Related Products */}
      {relatedProducts.length > 0 && (
        <div className="space-y-4 pt-8 border-t border-gray-100 dark:border-zinc-800">
          <h2 className="text-xl font-black tracking-tight text-gray-900 dark:text-white">
            Related Products You Might Like
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {relatedProducts.map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
