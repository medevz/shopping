/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShoppingBag, Award, Heart, CheckCircle, Users } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-10" id="about-page">
      <div className="text-center space-y-3">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400">
          <ShoppingBag className="h-7 w-7" />
        </div>
        <h1 className="text-3xl font-black tracking-tight text-gray-900 dark:text-white sm:text-4xl">
          About Me Shopping Zone
        </h1>
        <p className="mx-auto max-w-2xl text-sm text-gray-500 dark:text-zinc-400 leading-relaxed">
          Your elite central catalog for hand-picked fashion accessories, state-of-the-art smart technology, and premium household appliances curated from top digital stores.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
        <div className="rounded-2xl border border-gray-100 bg-white/50 p-6 text-center dark:border-zinc-800 dark:bg-zinc-900/30">
          <Award className="mx-auto h-8 w-8 text-indigo-500 mb-3" />
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Elite Curation</h3>
          <p className="text-xs text-gray-500 dark:text-zinc-500 mt-1 leading-relaxed">
            We scour thousands of vendor products to list only products with ratings greater than 4.5 stars.
          </p>
        </div>
        <div className="rounded-2xl border border-gray-100 bg-white/50 p-6 text-center dark:border-zinc-800 dark:bg-zinc-900/30">
          <Heart className="mx-auto h-8 w-8 text-pink-500 mb-3" />
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Customer First</h3>
          <p className="text-xs text-gray-500 dark:text-zinc-500 mt-1 leading-relaxed">
            Personal wishlist tracking and rapid redirects to the cheapest merchant platforms globally.
          </p>
        </div>
        <div className="rounded-2xl border border-gray-100 bg-white/50 p-6 text-center dark:border-zinc-800 dark:bg-zinc-900/30">
          <Users className="mx-auto h-8 w-8 text-emerald-500 mb-3" />
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Honest Affiliation</h3>
          <p className="text-xs text-gray-500 dark:text-zinc-500 mt-1 leading-relaxed">
            Transparent pricing metrics. No mock markups or hidden fees. We redirect directly to official shops.
          </p>
        </div>
      </div>

      <div className="rounded-3xl border border-gray-100 bg-gray-50/50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50 space-y-4">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white">Our Curation Standards</h3>
        <p className="text-xs text-gray-600 dark:text-zinc-400 leading-relaxed">
          Me Shopping Zone operates as a premium aggregator. When you click our "Buy Now" CTA, we seamlessly redirect you to our trusted merchant partners (Amazon, Flipkart, Myntra, etc.) using official secure tracking linkages. This ensures you acquire items at the absolute lowest available marketplace prices while enjoying partner delivery speeds and secure checkouts.
        </p>
        <ul className="space-y-2 text-xs text-gray-600 dark:text-zinc-400">
          <li className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-emerald-500 flex-shrink-0" />
            <span>Strict quality assurance check on every brand.</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-emerald-500 flex-shrink-0" />
            <span>Direct link checking to avoid phishing or dead domains.</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-emerald-500 flex-shrink-0" />
            <span>Frequent price updates and rapid discount badge tracking.</span>
          </li>
        </ul>
      </div>
    </div>
  );
};
