/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { FileText } from 'lucide-react';

export const Terms: React.FC = () => {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 space-y-8" id="terms-page">
      <div className="text-center space-y-3">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400">
          <FileText className="h-7 w-7" />
        </div>
        <h1 className="text-3xl font-black tracking-tight text-gray-900 dark:text-white">
          Terms & Conditions of Service
        </h1>
        <p className="text-xs text-gray-400 dark:text-zinc-500 font-mono uppercase tracking-widest">
          Last updated: July 2026
        </p>
      </div>

      <div className="prose prose-indigo dark:prose-invert max-w-none text-xs text-gray-600 dark:text-zinc-400 space-y-6 leading-relaxed font-medium">
        <section className="space-y-2">
          <h2 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">1. Acceptance of Terms</h2>
          <p>
            By accessing and browsing Me Shopping Zone, you explicitly accept these terms. If you do not agree to our policies, please refrain from clicking on our referral banners.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">2. Accuracy of Product Prices</h2>
          <p>
            We strive to display real-time pricing and accurate deal metrics. However, because prices fluctuate rapidly on major merchant platforms (such as Amazon), the final price listed on the checkout screen of the redirect store takes absolute precedence. We do not accept liability for discrepancies between this platform's listed price and the live partner store price.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">3. Intellectual Property</h2>
          <p>
            Brands, logos, and promotional product descriptions remain the sole property of their respective trademark holders. Reference to Amazon, Flipkart, Myntra, or individual brand names does not imply direct partnership or sponsorship, but represents standard affiliate curation mapping.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">4. Disclaimers</h2>
          <p>
            We operate strictly as an aggregator and provide links "as-is". We are not responsible for order cancellations, shipping errors, defective products, or payment processing failures on partner websites.
          </p>
        </section>
      </div>
    </div>
  );
};
