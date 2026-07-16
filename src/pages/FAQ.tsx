/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'What is Me Shopping Zone?',
      a: 'Me Shopping Zone is a premium, high-contrast affiliate shopping aggregator. We aggregate top deals on electronics, smart gadgets, home living, beauty, and premium fashion from major platforms like Amazon, Flipkart, Myntra, and more into a single seamless, ad-free storefront.'
    },
    {
      q: 'Do you fulfill deliveries directly?',
      a: 'No. When you select the "Buy Now" CTA, you will be securely redirected to our partner stores (like Amazon) in a new browser tab. The partner store will process your payment, handle order fulfillment, and oversee your shipments securely.'
    },
    {
      q: 'Does using your links cost extra?',
      a: 'Absolutely not! In fact, we scan for active coupons and lightning discounts so that you acquire products at equivalent or lower costs compared to browsing those merchant platforms directly. We may receive a small commission from the merchant which helps maintain this platform.'
    },
    {
      q: 'Are the products authentic?',
      a: 'Yes. Every listed product is hand-picked and verified to trace back to official brand stores and highly-rated sellers with verified seller badges.'
    },
    {
      q: 'How do I save products to buy later?',
      a: 'You can tap the heart icon on any product card or detail screen to save it. Create a free shopper account using your email to persist your curated wishlist.'
    }
  ];

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 space-y-8" id="faq-page">
      <div className="text-center space-y-3">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400">
          <HelpCircle className="h-7 w-7" />
        </div>
        <h1 className="text-3xl font-black tracking-tight text-gray-900 dark:text-white">
          Frequently Asked Questions
        </h1>
        <p className="text-sm text-gray-500 dark:text-zinc-400">
          Everything you need to know about our shopping aggregation, affiliate tracking, and client policies.
        </p>
      </div>

      <div className="space-y-4 pt-4">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div 
              key={idx}
              className="rounded-2xl border border-gray-100 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between p-5 text-left focus:outline-none"
              >
                <span className="text-sm font-bold text-gray-900 dark:text-white">
                  {faq.q}
                </span>
                {isOpen ? <ChevronUp className="h-4 w-4 text-indigo-500" /> : <ChevronDown className="h-4 w-4 text-gray-400" />}
              </button>
              
              {isOpen && (
                <div className="px-5 pb-5 border-t border-gray-50 dark:border-zinc-850 pt-3">
                  <p className="text-xs text-gray-600 dark:text-zinc-400 leading-relaxed font-medium">
                    {faq.a}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
