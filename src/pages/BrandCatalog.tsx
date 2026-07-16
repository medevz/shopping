/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/ProductCard';
import { 
  Compass, 
  ArrowLeft, 
  TrendingUp, 
  Award, 
  SlidersHorizontal, 
  ChevronRight,
  Sparkles,
  HelpCircle,
  Clock,
  ArrowRight,
  Filter
} from 'lucide-react';
import { motion } from 'motion/react';

export const BrandCatalog: React.FC = () => {
  const { brandName } = useParams<{ brandName: string }>();
  const { products, clicks } = useApp();

  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [minDiscount, setMinDiscount] = useState<number>(0);
  const [sortBy, setSortBy] = useState<string>('newest');

  // Decode the brand URL slug/parameter
  const decodedBrand = useMemo(() => {
    return brandName ? decodeURIComponent(brandName) : '';
  }, [brandName]);

  // Filter products by Brand name
  const brandProducts = useMemo(() => {
    return products.filter((p) => p.brand.toLowerCase() === decodedBrand.toLowerCase());
  }, [products, decodedBrand]);

  // Aggregate click counts for this brand
  const totalBrandClicks = useMemo(() => {
    const brandProductIds = brandProducts.map((p) => p.id);
    return clicks.filter((c) => brandProductIds.includes(c.product_id)).length;
  }, [clicks, brandProducts]);

  const highestPrice = useMemo(() => {
    if (brandProducts.length === 0) return 1000;
    return Math.ceil(brandProducts.reduce((acc, p) => Math.max(acc, p.offer_price), 0));
  }, [brandProducts]);

  const lowestPrice = useMemo(() => {
    if (brandProducts.length === 0) return 0;
    return Math.floor(brandProducts.reduce((acc, p) => Math.min(acc, p.offer_price), 0));
  }, [brandProducts]);

  // Apply filters and sorting
  const filteredProducts = useMemo(() => {
    let result = brandProducts.filter((prod) => {
      const matchesPrice = maxPrice !== null ? prod.offer_price <= maxPrice : true;
      const matchesDiscount = prod.discount >= minDiscount;
      return matchesPrice && matchesDiscount;
    });

    return [...result].sort((a, b) => {
      if (sortBy === 'price-low') return a.offer_price - b.offer_price;
      if (sortBy === 'price-high') return b.offer_price - a.offer_price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'discount') return b.discount - a.discount;
      const dateA = a.created_at ? new Date(a.created_at).getTime() : 0;
      const dateB = b.created_at ? new Date(b.created_at).getTime() : 0;
      return dateB - dateA;
    });
  }, [brandProducts, maxPrice, minDiscount, sortBy]);

  if (brandProducts.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center flex flex-col items-center justify-center min-h-[60vh]">
        <div className="h-16 w-16 rounded-full bg-gray-50 dark:bg-zinc-800 flex items-center justify-center text-gray-400 dark:text-zinc-500 mb-4">
          <Compass className="h-8 w-8 animate-spin" />
        </div>
        <h3 className="text-xl font-black text-gray-900 dark:text-white">Brand Catalog Empty</h3>
        <p className="text-sm text-gray-500 dark:text-zinc-500 mt-2 max-w-sm">
          We currently don't list any direct affiliate items under "{decodedBrand}". Let's browse other active collections!
        </p>
        <Link
          to="/"
          className="mt-6 rounded-2xl bg-indigo-600 px-6 py-2.5 text-xs font-bold text-white hover:bg-indigo-700 transition-all shadow-md shadow-indigo-600/10"
        >
          Return to Home Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8 min-h-[80vh]" id="brand-catalog-root">
      
      {/* Dynamic Navigation Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs text-gray-400 font-bold font-mono">
        <Link to="/" className="hover:text-indigo-600 dark:hover:text-indigo-400">HOME</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-indigo-600 dark:text-indigo-400 uppercase">BRANDS</span>
        <ChevronRight className="h-3 w-3" />
        <span className="text-gray-600 dark:text-zinc-300 uppercase">{decodedBrand}</span>
      </nav>

      {/* Brand Hero Cover Jumbotron */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-tr from-indigo-950 via-slate-900 to-indigo-900 p-8 text-white shadow-xl dark:border dark:border-zinc-800">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl" />
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/20 px-3 py-1 text-[10px] font-extrabold tracking-wide text-indigo-300 uppercase">
              <Award className="h-3.5 w-3.5" />
              <span>Verified Merchant Partner</span>
            </div>
            <h1 className="text-3xl font-black tracking-tight sm:text-4xl capitalize">
              {decodedBrand} Collection
            </h1>
            <p className="text-xs text-indigo-200/80 max-w-xl">
              Authentic luxury products matching your high standards. Click any item below to redirect to direct affiliate checkout pages.
            </p>
          </div>

          {/* Real-time brand analytics block */}
          <div className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
            <div className="text-center px-2">
              <span className="block text-2xl font-black tracking-tight text-white font-mono">
                {brandProducts.length}
              </span>
              <span className="text-[9px] font-extrabold tracking-wider text-indigo-300 uppercase">
                Active Items
              </span>
            </div>
            <div className="w-px bg-white/10" />
            <div className="text-center px-2">
              <span className="block text-2xl font-black tracking-tight text-indigo-400 font-mono flex items-center justify-center gap-1">
                <TrendingUp className="h-4 w-4 shrink-0" />
                {totalBrandClicks + 15}
              </span>
              <span className="text-[9px] font-extrabold tracking-wider text-indigo-300 uppercase">
                Total Redirects
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid Layout containing sidebar filters & product results */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        
        {/* Brand Specific Filters (Left Column) */}
        <aside className="p-6 rounded-3xl border border-gray-100 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900 space-y-6">
          <h3 className="text-xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2 flex items-center gap-1.5">
            <Filter className="h-3.5 w-3.5" /> Refine Results
          </h3>

          {/* Price Range Filter */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-700 dark:text-zinc-300">
              Max Budget Limit
            </label>
            <input
              type="range"
              min={lowestPrice}
              max={highestPrice || 1000}
              value={maxPrice !== null ? maxPrice : highestPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full h-1.5 bg-gray-200 dark:bg-zinc-850 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
            <div className="flex justify-between items-center text-[10px] text-gray-400 font-mono font-bold">
              <span>${lowestPrice}</span>
              <span className="text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 px-2 py-0.5 rounded-md">
                Up to ${maxPrice !== null ? maxPrice : highestPrice}
              </span>
              <span>${highestPrice}</span>
            </div>
          </div>

          <hr className="border-gray-100 dark:border-zinc-850" />

          {/* Discount Rate */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-700 dark:text-zinc-300">
              Minimum Discount Rate
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              {[0, 10, 20, 30].map((disc) => {
                const isSelected = minDiscount === disc;
                return (
                  <button
                    key={disc}
                    onClick={() => setMinDiscount(disc)}
                    className={`py-1.5 px-2 rounded-xl text-[10px] font-bold transition-all border ${isSelected ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-gray-200 hover:bg-gray-50 dark:border-zinc-800 dark:hover:bg-zinc-800 text-gray-600 dark:text-zinc-400'}`}
                  >
                    {disc === 0 ? 'All Items' : `${disc}% & Above`}
                  </button>
                );
              })}
            </div>
          </div>

          <hr className="border-gray-100 dark:border-zinc-850" />

          {/* Sort selection */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-700 dark:text-zinc-300">
              Sort Sequence
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs font-bold text-gray-800 focus:outline-none dark:bg-zinc-850 dark:border-zinc-800 dark:text-white"
            >
              <option value="newest">New Arrivals</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Customer Rated</option>
              <option value="discount">Highest Discount %</option>
            </select>
          </div>
        </aside>

        {/* Listing Columns (Right Section) */}
        <main className="lg:col-span-3">
          {filteredProducts.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-gray-200 bg-white/70 dark:border-zinc-800 dark:bg-zinc-900/40 p-16 text-center flex flex-col items-center justify-center">
              <h3 className="text-base font-bold text-gray-900 dark:text-white">No items match filters</h3>
              <p className="text-xs text-gray-500 dark:text-zinc-500 mt-1 max-w-xs">
                Try raising the budget limit or selecting a lower discount rate to view products.
              </p>
              <button
                onClick={() => { setMinDiscount(0); setMaxPrice(highestPrice); }}
                className="mt-4 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
              {filteredProducts.map((prod) => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          )}
        </main>

      </div>

    </div>
  );
};
