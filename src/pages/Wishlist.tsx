/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/ProductCard';
import { Heart, ArrowLeft, ShoppingBag } from 'lucide-react';

export const Wishlist: React.FC = () => {
  const { wishlist, products, loading } = useApp();

  // Map wishlist items to products
  const wishlistedProducts = useMemo(() => {
    const ids = wishlist.map((item) => item.product_id);
    return products.filter((prod) => ids.includes(prod.id));
  }, [wishlist, products]);

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 flex flex-col items-center justify-center min-h-[50vh]">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
        <p className="mt-4 text-sm text-gray-500 font-mono">Unlocking your saved selection...</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6 min-h-[60vh]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-4 dark:border-zinc-800">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
            <Heart className="h-6 w-6 text-pink-500 fill-current" />
            My Curated Wishlist
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            You have {wishlistedProducts.length} items saved in your collection.
          </p>
        </div>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Continue Shopping
        </Link>
      </div>

      {wishlistedProducts.length === 0 ? (
        <div className="text-center py-16 flex flex-col items-center justify-center">
          <div className="h-16 w-16 rounded-full bg-gray-50 dark:bg-zinc-800/50 flex items-center justify-center text-gray-400 mb-4">
            <ShoppingBag className="h-7 w-7" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">Your wishlist is empty</h3>
          <p className="text-sm text-gray-500 dark:text-zinc-500 mt-1 max-w-xs">
            Start browsing our special lightning deals and tap the heart icon to save products!
          </p>
          <Link
            to="/"
            className="mt-6 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Explore Today's Deals
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {wishlistedProducts.map((prod) => (
            <ProductCard key={prod.id} product={prod} />
          ))}
        </div>
      )}
    </div>
  );
};
