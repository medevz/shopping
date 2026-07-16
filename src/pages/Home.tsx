/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { BannerSlider } from '../components/BannerSlider';
import { CategorySlider } from '../components/CategorySlider';
import { ProductCard } from '../components/ProductCard';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Compass, 
  Flame, 
  ShoppingBag, 
  ArrowRight, 
  Grid, 
  Filter, 
  AlertCircle,
  SlidersHorizontal,
  X,
  Check,
  Sliders,
  DollarSign,
  Percent,
  Layers,
  Star,
  ChevronDown,
  RefreshCw
} from 'lucide-react';

export const Home: React.FC = () => {
  const { 
    products, 
    selectedCategory, 
    searchQuery, 
    loading, 
    categories, 
    setSelectedCategory,
    setSearchQuery
  } = useApp();

  const [visibleCount, setVisibleCount] = useState(8);

  // Advanced filter states
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [minDiscount, setMinDiscount] = useState<number>(0);
  const [sortBy, setSortBy] = useState<string>('newest');
  const [showFiltersMobile, setShowFiltersMobile] = useState<boolean>(false);
  const [isCatalogMode, setIsCatalogMode] = useState<boolean>(false);

  // Find price boundaries of the current products catalog
  const highestPrice = useMemo(() => {
    if (products.length === 0) return 1000;
    return Math.ceil(products.reduce((acc, p) => Math.max(acc, p.offer_price), 0));
  }, [products]);

  const lowestPrice = useMemo(() => {
    if (products.length === 0) return 0;
    return Math.floor(products.reduce((acc, p) => Math.min(acc, p.offer_price), 0));
  }, [products]);

  // Sync maxPrice once when products are loaded
  useEffect(() => {
    if (highestPrice > 0 && maxPrice === null) {
      setMaxPrice(highestPrice);
    }
  }, [highestPrice, maxPrice]);

  // Collect unique brands from catalog
  const allBrands = useMemo(() => {
    const brands = products.map((p) => p.brand).filter(Boolean);
    return Array.from(new Set(brands)).sort();
  }, [products]);

  // Memoized filtered and sorted products
  const filteredProducts = useMemo(() => {
    let result = products.filter((prod) => {
      const matchesCategory = selectedCategory ? prod.category_id === selectedCategory : true;
      const matchesSearch = searchQuery
        ? prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          prod.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
          prod.description.toLowerCase().includes(searchQuery.toLowerCase())
        : true;
      const matchesBrand = selectedBrands.length > 0 ? selectedBrands.includes(prod.brand) : true;
      const matchesPrice = maxPrice !== null ? prod.offer_price <= maxPrice : true;
      const matchesDiscount = prod.discount >= minDiscount;

      return matchesCategory && matchesSearch && matchesBrand && matchesPrice && matchesDiscount;
    });

    // Sorting
    return [...result].sort((a, b) => {
      if (sortBy === 'price-low') {
        return a.offer_price - b.offer_price;
      }
      if (sortBy === 'price-high') {
        return b.offer_price - a.offer_price;
      }
      if (sortBy === 'rating') {
        return b.rating - a.rating;
      }
      if (sortBy === 'discount') {
        return b.discount - a.discount;
      }
      // default: newest
      const dateA = a.created_at ? new Date(a.created_at).getTime() : 0;
      const dateB = b.created_at ? new Date(b.created_at).getTime() : 0;
      return dateB - dateA;
    });
  }, [products, selectedCategory, searchQuery, selectedBrands, maxPrice, minDiscount, sortBy]);

  // Today's Deals
  const dealsProducts = useMemo(() => {
    return products.filter((p) => p.is_deal).slice(0, 4);
  }, [products]);

  // Trending Products
  const trendingProducts = useMemo(() => {
    return products.filter((p) => p.is_trending).slice(0, 4);
  }, [products]);

  // Latest Products
  const latestProducts = useMemo(() => {
    return [...products].sort((a, b) => {
      const dateA = a.created_at ? new Date(a.created_at).getTime() : 0;
      const dateB = b.created_at ? new Date(b.created_at).getTime() : 0;
      return dateB - dateA;
    });
  }, [products]);

  const activeCategoryName = useMemo(() => {
    if (!selectedCategory) return null;
    return categories.find((c) => c.id === selectedCategory)?.name || 'Category';
  }, [selectedCategory, categories]);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 4);
  };

  const handleBrandToggle = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const resetAllFilters = () => {
    setSelectedBrands([]);
    setMaxPrice(highestPrice);
    setMinDiscount(0);
    setSortBy('newest');
    setSearchQuery('');
    setSelectedCategory(null);
    setIsCatalogMode(false);
  };

  const isFilteringOrCatalog = !!(selectedCategory || searchQuery || isCatalogMode || selectedBrands.length > 0 || minDiscount > 0 || (maxPrice !== null && maxPrice < highestPrice));

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 flex flex-col items-center justify-center min-h-[50vh]">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
        <p className="mt-4 text-sm text-gray-500 font-mono">Curating premium retail collections...</p>
      </div>
    );
  }

  // Common filters JSX panel
  const FiltersPanelContent = () => (
    <div className="space-y-6">
      {/* Category selector */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-3 flex items-center gap-1.5">
          <Layers className="h-3.5 w-3.5" /> Categories
        </h4>
        <div className="space-y-1.5">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`w-full text-left px-3 py-2 text-xs font-bold rounded-xl transition-all flex items-center justify-between ${!selectedCategory ? 'bg-indigo-600 text-white' : 'hover:bg-gray-100 dark:hover:bg-zinc-800 text-gray-700 dark:text-zinc-300'}`}
          >
            <span>All Categories</span>
            {!selectedCategory && <Check className="h-3 w-3" />}
          </button>
          {categories.map((cat) => {
            const isSel = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`w-full text-left px-3 py-2 text-xs font-bold rounded-xl transition-all flex items-center justify-between ${isSel ? 'bg-indigo-600 text-white' : 'hover:bg-gray-100 dark:hover:bg-zinc-800 text-gray-700 dark:text-zinc-300'}`}
              >
                <span>{cat.name}</span>
                {isSel && <Check className="h-3 w-3" />}
              </button>
            );
          })}
        </div>
      </div>

      <hr className="border-gray-100 dark:border-zinc-800" />

      {/* Brand Selection */}
      {allBrands.length > 0 && (
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-3 flex items-center gap-1.5">
            <Compass className="h-3.5 w-3.5" /> Brands
          </h4>
          <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
            {allBrands.map((brand) => {
              const isChecked = selectedBrands.includes(brand);
              return (
                <button
                  key={brand}
                  onClick={() => handleBrandToggle(brand)}
                  className={`w-full text-left px-3 py-2 text-xs font-semibold rounded-xl transition-all flex items-center justify-between ${isChecked ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/30 dark:text-indigo-400' : 'hover:bg-gray-50 dark:hover:bg-zinc-800/40 text-gray-600 dark:text-zinc-400'}`}
                >
                  <span className="truncate">{brand}</span>
                  <div className={`h-4 w-4 rounded flex items-center justify-center border transition-all ${isChecked ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-gray-300 dark:border-zinc-700'}`}>
                    {isChecked && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <hr className="border-gray-100 dark:border-zinc-800" />

      {/* Price filter */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-3 flex items-center gap-1.5">
          <DollarSign className="h-3.5 w-3.5" /> Max Price
        </h4>
        <div className="px-1 space-y-2">
          <input
            type="range"
            min={lowestPrice}
            max={highestPrice || 1000}
            value={maxPrice !== null ? maxPrice : highestPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full h-1.5 bg-gray-200 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          />
          <div className="flex justify-between items-center text-[10px] text-gray-400 font-bold font-mono">
            <span>${lowestPrice}</span>
            <span className="text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 px-2 py-0.5 rounded-md">
              Up to ${maxPrice !== null ? maxPrice : highestPrice}
            </span>
            <span>${highestPrice}</span>
          </div>
        </div>
      </div>

      <hr className="border-gray-100 dark:border-zinc-800" />

      {/* Discount filter */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-3 flex items-center gap-1.5">
          <Percent className="h-3.5 w-3.5" /> Minimum Discount
        </h4>
        <div className="grid grid-cols-2 gap-1.5">
          {[0, 10, 25, 35].map((disc) => {
            const isSel = minDiscount === disc;
            return (
              <button
                key={disc}
                onClick={() => setMinDiscount(disc)}
                className={`py-1.5 px-2 rounded-xl text-xs font-bold transition-all border ${isSel ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm' : 'border-gray-200 hover:bg-gray-50 dark:border-zinc-800 dark:hover:bg-zinc-800 text-gray-600 dark:text-zinc-400'}`}
              >
                {disc === 0 ? 'All items' : `${disc}% & Above`}
              </button>
            );
          })}
        </div>
      </div>

      <hr className="border-gray-100 dark:border-zinc-800 animate-pulse" />

      {/* Reset Action */}
      <button
        onClick={resetAllFilters}
        className="w-full flex h-10 items-center justify-center gap-1.5 rounded-xl border border-dashed border-red-200 bg-red-50/50 hover:bg-red-50 text-xs font-bold text-red-600 dark:border-red-950/20 dark:bg-red-950/10 dark:text-red-400 dark:hover:bg-red-950/20 transition-all"
      >
        <RefreshCw className="h-3.5 w-3.5" />
        <span>Reset Catalog Filters</span>
      </button>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 space-y-10" id="home-page-container">
      
      {/* Search or advanced catalog filters active layout */}
      {isFilteringOrCatalog ? (
        <div className="space-y-6" id="catalog-section">
          
          {/* Catalog Top Header & Summary */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-3xl border border-gray-100 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900/60 backdrop-blur-md">
            <div>
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400">
                  <SlidersHorizontal className="h-4 w-4" />
                </div>
                <h1 className="text-xl font-black tracking-tight text-gray-900 dark:text-white">
                  {searchQuery ? `Results for "${searchQuery}"` : activeCategoryName ? `${activeCategoryName} Catalog` : 'Premium Zone Catalog'}
                </h1>
              </div>
              <p className="text-xs text-gray-400 dark:text-zinc-500 mt-1 font-medium">
                Found <span className="font-bold text-indigo-600 dark:text-indigo-400">{filteredProducts.length}</span> luxury affiliate choices matching your active preferences.
              </p>
            </div>

            {/* Controls Toolbar: Mobile filter trigger + Sort drop down */}
            <div className="flex items-center gap-2.5 self-end md:self-auto">
              
              {/* Mobile Filter Toggle */}
              <button
                onClick={() => setShowFiltersMobile(true)}
                className="lg:hidden flex h-10 px-3.5 items-center gap-2 rounded-xl border border-gray-200 bg-white text-xs font-bold text-gray-700 hover:bg-gray-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
              >
                <Filter className="h-3.5 w-3.5" />
                <span>Filters</span>
              </button>

              {/* Sorting Selection */}
              <div className="relative flex items-center gap-2 bg-gray-50/50 border border-gray-200/60 rounded-xl px-2.5 py-1.5 dark:bg-zinc-850 dark:border-zinc-800">
                <span className="text-[10px] font-extrabold uppercase tracking-wide text-gray-400 dark:text-zinc-500">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent text-xs font-bold text-gray-800 focus:outline-none dark:text-white cursor-pointer"
                  id="catalog-sort-select"
                >
                  <option value="newest" className="dark:bg-zinc-900 text-gray-800 dark:text-white font-medium">Newest First</option>
                  <option value="price-low" className="dark:bg-zinc-900 text-gray-800 dark:text-white font-medium">Price: Low to High</option>
                  <option value="price-high" className="dark:bg-zinc-900 text-gray-800 dark:text-white font-medium">Price: High to Low</option>
                  <option value="rating" className="dark:bg-zinc-900 text-gray-800 dark:text-white font-medium">Customer Rating</option>
                  <option value="discount" className="dark:bg-zinc-900 text-gray-800 dark:text-white font-medium">Discount %</option>
                </select>
              </div>

              {/* Exit Catalog Mode button */}
              <button
                onClick={resetAllFilters}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-50 hover:bg-red-50 text-gray-500 hover:text-red-500 dark:bg-zinc-850 dark:hover:bg-red-950/20"
                title="Go back to Home dashboard"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>

          {/* Two Column Grid layout for Desktop Sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
            
            {/* Desktop Left Sidebar: Glassmorphic panel containing filters */}
            <aside className="hidden lg:block lg:col-span-1 p-6 rounded-3xl border border-gray-100 bg-white/70 backdrop-blur-md shadow-sm dark:border-zinc-800/60 dark:bg-zinc-900/40 sticky top-24 max-h-[80vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-sm font-extrabold text-gray-900 dark:text-white flex items-center gap-1.5">
                  <SlidersHorizontal className="h-4 w-4 text-indigo-500" />
                  <span>Catalog Filters</span>
                </h3>
                <button
                  onClick={resetAllFilters}
                  className="text-[10px] font-bold text-gray-400 hover:text-red-500 dark:text-zinc-500 dark:hover:text-red-400"
                >
                  Clear All
                </button>
              </div>
              <FiltersPanelContent />
            </aside>

            {/* Right Column: Listing Cards */}
            <main className="lg:col-span-3 space-y-8">
              {filteredProducts.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-gray-200 bg-white p-16 text-center flex flex-col items-center justify-center dark:border-zinc-850">
                  <div className="h-16 w-16 rounded-full bg-indigo-50 dark:bg-indigo-950/20 flex items-center justify-center text-indigo-500 mb-4">
                    <AlertCircle className="h-8 w-8 animate-bounce" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">No products match filters</h3>
                  <p className="text-sm text-gray-500 dark:text-zinc-500 mt-1.5 max-w-md">
                    We couldn't find any products matching your specific query, price brackets, or discount rates.
                  </p>
                  <button
                    onClick={resetAllFilters}
                    className="mt-6 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-indigo-700 shadow-lg shadow-indigo-600/10"
                  >
                    Reset Search Preferences
                  </button>
                </div>
              ) : (
                <div>
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
                    {filteredProducts.slice(0, visibleCount).map((prod) => (
                      <ProductCard key={prod.id} product={prod} />
                    ))}
                  </div>
                  
                  {filteredProducts.length > visibleCount && (
                    <div className="flex justify-center mt-10">
                      <button
                        onClick={handleLoadMore}
                        className="rounded-xl border border-gray-200 bg-white px-6 py-2.5 text-xs font-bold text-gray-700 hover:bg-gray-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                      >
                        Show More Premium Items
                      </button>
                    </div>
                  )}
                </div>
              )}
            </main>
          </div>

          {/* Mobile Drawer Slide-out Sheet (Framer Motion) */}
          <AnimatePresence>
            {showFiltersMobile && (
              <>
                {/* Backdrop overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.5 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setShowFiltersMobile(false)}
                  className="fixed inset-0 z-50 bg-black backdrop-blur-sm lg:hidden"
                />

                {/* Sliding panel */}
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '-100%' }}
                  transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                  className="fixed inset-y-0 left-0 z-50 w-full max-w-xs bg-white dark:bg-zinc-900 p-6 shadow-2xl flex flex-col lg:hidden"
                >
                  <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-zinc-800 mb-5">
                    <h3 className="text-sm font-extrabold text-gray-900 dark:text-white flex items-center gap-1.5">
                      <SlidersHorizontal className="h-4 w-4 text-indigo-500" />
                      <span>Catalog Filters</span>
                    </h3>
                    <button
                      onClick={() => setShowFiltersMobile(false)}
                      className="p-1 rounded-lg text-gray-400 hover:text-gray-900 hover:bg-gray-50 dark:hover:bg-zinc-800"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Scrollable controls */}
                  <div className="flex-1 overflow-y-auto pb-6">
                    <FiltersPanelContent />
                  </div>

                  {/* Actions Bar inside Drawer */}
                  <div className="pt-4 border-t border-gray-100 dark:border-zinc-800 mt-auto flex gap-2">
                    <button
                      onClick={() => { resetAllFilters(); setShowFiltersMobile(false); }}
                      className="flex-1 py-2.5 rounded-xl border border-gray-200 text-xs font-bold text-gray-600 dark:border-zinc-800 dark:text-zinc-400"
                    >
                      Reset All
                    </button>
                    <button
                      onClick={() => setShowFiltersMobile(false)}
                      className="flex-1 py-2.5 rounded-xl bg-indigo-600 text-xs font-bold text-white"
                    >
                      Apply Filters
                    </button>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>

        </div>
      ) : (
        <>
          {/* Top Banner Slider */}
          <BannerSlider />

          {/* Categories Horizontal Selector */}
          <CategorySlider />

          {/* Quick Browse Catalog banner CTA */}
          <div className="rounded-3xl border border-indigo-100 bg-indigo-50/50 p-6 dark:border-indigo-950/40 dark:bg-indigo-950/20 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <h3 className="text-base font-extrabold text-gray-900 dark:text-white flex items-center gap-1.5 justify-center sm:justify-start">
                <Sliders className="h-4 w-4 text-indigo-600 dark:text-indigo-400 animate-pulse" />
                <span>Advanced Product Finder</span>
              </h3>
              <p className="text-xs text-gray-500 dark:text-zinc-400 font-medium">
                Filter our complete boutique catalog by specific Brand, Price budgets, and High Discount items in real-time.
              </p>
            </div>
            <button
              onClick={() => setIsCatalogMode(true)}
              className="flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-4 py-2.5 shadow-lg shadow-indigo-600/10 transition-all active:scale-95 shrink-0"
            >
              <span>Browse Advanced Catalog</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Offer Cards (Amazon / Meesho premium visual feel) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-pink-500 to-rose-600 p-6 text-white shadow-lg">
              <span className="text-xs font-bold uppercase tracking-widest text-pink-100">Limited offer</span>
              <h3 className="text-xl font-black tracking-tight mt-1.5 mb-1 leading-snug">Flat 35% Cash off on Smart Gadgets</h3>
              <p className="text-xs text-white/80 max-w-[190px]">Use the premium code: GADGET35 at final affiliate redirect page.</p>
              <div className="absolute -bottom-8 -right-8 h-32 w-32 rounded-full bg-white/10 blur-xl" />
            </div>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-500 to-purple-600 p-6 text-white shadow-lg">
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-100">Super Saver Deals</span>
              <h3 className="text-xl font-black tracking-tight mt-1.5 mb-1 leading-snug">Elite Footwear starting at $19.99</h3>
              <p className="text-xs text-white/80 max-w-[190px]">Step in ultimate style. Handcrafted collections curated from trusted sellers.</p>
              <div className="absolute -bottom-8 -right-8 h-32 w-32 rounded-full bg-white/10 blur-xl" />
            </div>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-500 to-orange-600 p-6 text-white shadow-lg">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-100">Trending Now</span>
              <h3 className="text-xl font-black tracking-tight mt-1.5 mb-1 leading-snug">Upgrade Kitchen Living Essentials</h3>
              <p className="text-xs text-white/80 max-w-[190px]">Unlocks digital fryers, smart appliances, and culinary knives up to 40% off.</p>
              <div className="absolute -bottom-8 -right-8 h-32 w-32 rounded-full bg-white/10 blur-xl" />
            </div>
          </div>

          {/* Today's Deals Block */}
          {dealsProducts.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2 dark:border-zinc-800">
                <h2 className="text-xl font-black tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
                  <Sparkles className="h-5.5 w-5.5 text-amber-500" />
                  Today's Lightning Deals
                </h2>
                <span className="text-xs font-bold text-gray-400 dark:text-zinc-500">Ends soon</span>
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {dealsProducts.map((prod) => (
                  <ProductCard key={prod.id} product={prod} />
                ))}
              </div>
            </div>
          )}

          {/* Trending Products Block */}
          {trendingProducts.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2 dark:border-zinc-800">
                <h2 className="text-xl font-black tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
                  <Flame className="h-5.5 w-5.5 text-pink-500" />
                  Trending Hot Sellers
                </h2>
                <span className="text-xs font-bold text-gray-400 dark:text-zinc-500">Highly Clicked Items</span>
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {trendingProducts.map((prod) => (
                  <ProductCard key={prod.id} product={prod} />
                ))}
              </div>
            </div>
          )}

          {/* Newest Products Block */}
          {latestProducts.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2 dark:border-zinc-800">
                <h2 className="text-xl font-black tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
                  <Compass className="h-5.5 w-5.5 text-indigo-500" />
                  Newest Additions
                </h2>
                <span className="text-xs font-bold text-gray-400 dark:text-zinc-500">Fresh arrivals</span>
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {latestProducts.slice(0, visibleCount).map((prod) => (
                  <ProductCard key={prod.id} product={prod} />
                ))}
              </div>
              {latestProducts.length > visibleCount && (
                <div className="flex justify-center pt-6">
                  <button
                    onClick={handleLoadMore}
                    className="rounded-xl border border-gray-200 bg-white px-6 py-2.5 text-xs font-bold text-gray-700 hover:bg-gray-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  >
                    Show More Arrivals
                  </button>
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
};
