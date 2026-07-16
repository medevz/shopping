/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, ArrowRight, Tag } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const BannerSlider: React.FC = () => {
  const { banners, loading } = useApp();
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    if (banners.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % banners.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [banners]);

  if (loading || banners.length === 0) {
    return (
      <div className="relative w-full h-[280px] sm:h-[380px] lg:h-[450px] rounded-3xl bg-gradient-to-r from-indigo-900 to-purple-900 overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-grid-white/[0.05]" />
        <div className="relative z-10 flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-white border-t-transparent" />
          <p className="text-white/60 text-xs font-mono">Pre-seeding deals zone...</p>
        </div>
      </div>
    );
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % banners.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const handleBannerClick = (link: string) => {
    if (link.startsWith('http')) {
      window.open(link, '_blank', 'noreferrer');
    } else {
      navigate(link);
    }
  };

  const currentBanner = banners[currentIndex];

  return (
    <div className="relative group w-full h-[220px] sm:h-[350px] md:h-[420px] rounded-3xl overflow-hidden shadow-xl" id="banner-slider">
      {/* Background slide containing image */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentBanner.id}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="absolute inset-0 w-full h-full cursor-pointer"
          onClick={() => handleBannerClick(currentBanner.redirect_link)}
        >
          <img
            src={currentBanner.image_url}
            alt="Promotion Banner"
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            referrerPolicy="no-referrer"
          />
          {/* Glass Overlay with text */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex items-end">
            <div className="p-6 sm:p-10 md:p-12 text-white max-w-2xl">
              <span className="inline-flex items-center gap-1 bg-indigo-600 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full mb-3 shadow">
                <Tag className="h-3 w-3" /> Special Exclusive Deal
              </span>
              <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-2 sm:mb-4 bg-gradient-to-r from-white via-gray-100 to-indigo-100 bg-clip-text text-transparent">
                Supercharge Your Shopping
              </h1>
              <p className="text-xs sm:text-sm md:text-base text-gray-200/90 max-w-lg font-medium leading-relaxed hidden sm:block mb-4">
                Grab hot items at incredible prices. Hand-picked elite choices selected with discount rates up to 70% off.
              </p>
              <button className="flex items-center gap-1.5 bg-white text-gray-900 font-bold text-xs sm:text-sm px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl shadow hover:bg-indigo-600 hover:text-white transition-all duration-300">
                <span>View Offer</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Slide Navigation Buttons */}
      {banners.length > 1 && (
        <>
          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur-md text-white border border-white/20 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white hover:text-gray-900"
            aria-label="Previous Banner"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur-md text-white border border-white/20 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white hover:text-gray-900"
            aria-label="Next Banner"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Dots Indicators */}
          <div className="absolute bottom-4 right-1/2 translate-x-1/2 flex gap-1.5 z-20">
            {banners.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${idx === currentIndex ? 'w-6 bg-indigo-500' : 'w-2 bg-white/40 hover:bg-white/70'}`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};
