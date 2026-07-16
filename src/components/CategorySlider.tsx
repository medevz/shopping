/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { Grid } from 'lucide-react';

export const CategorySlider: React.FC = () => {
  const { categories, selectedCategory, setSelectedCategory } = useApp();

  return (
    <div className="w-full py-2" id="category-slider-container">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-indigo-600 dark:bg-indigo-400" />
          Explore Hot Categories
        </h2>
        {selectedCategory && (
          <button
            onClick={() => setSelectedCategory(null)}
            className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300 hover:underline"
          >
            Clear Filter
          </button>
        )}
      </div>

      {/* Horizontal scrollbar block */}
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-200 dark:scrollbar-thumb-zinc-800">
        
        {/* "All" category button */}
        <motion.button
          onClick={() => setSelectedCategory(null)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`flex flex-col items-center gap-2 min-w-[80px] p-2.5 rounded-2xl transition-all duration-300 ${!selectedCategory ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'bg-gray-50 text-gray-700 hover:bg-gray-100 dark:bg-zinc-800/40 dark:text-zinc-300 dark:hover:bg-zinc-800'}`}
          id="category-item-all"
        >
          <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${!selectedCategory ? 'bg-white/20' : 'bg-indigo-50 dark:bg-indigo-950/40'}`}>
            <Grid className={`h-6 w-6 ${!selectedCategory ? 'text-white' : 'text-indigo-600 dark:text-indigo-400'}`} />
          </div>
          <span className="text-xs font-bold tracking-wide">All Products</span>
        </motion.button>

        {/* Dynamic Categories */}
        {categories.map((cat) => {
          const isActive = selectedCategory === cat.id;
          return (
            <motion.button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex flex-col items-center gap-2 min-w-[85px] max-w-[120px] p-2.5 rounded-2xl transition-all duration-300 ${isActive ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'bg-gray-50 text-gray-700 hover:bg-gray-100 dark:bg-zinc-800/40 dark:text-zinc-300 dark:hover:bg-zinc-800'}`}
              id={`category-item-${cat.id}`}
            >
              <div className="relative h-12 w-12 rounded-xl overflow-hidden shadow-inner flex items-center justify-center bg-gray-200">
                <img
                  src={cat.image_url}
                  alt={cat.name}
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
                {isActive && <div className="absolute inset-0 bg-indigo-600/30 backdrop-blur-[1px]" />}
              </div>
              <span className="text-xs font-bold tracking-wide text-center truncate w-full">
                {cat.name}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};
