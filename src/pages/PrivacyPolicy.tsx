/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const PrivacyPolicy: React.FC = () => {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 space-y-8" id="privacy-page">
      <div className="text-center space-y-3">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400">
          <ShieldCheck className="h-7 w-7" />
        </div>
        <h1 className="text-3xl font-black tracking-tight text-gray-900 dark:text-white">
          Privacy & Affiliate Disclosures
        </h1>
        <p className="text-xs text-gray-400 dark:text-zinc-500 font-mono uppercase tracking-widest">
          Last updated: July 2026
        </p>
      </div>

      <div className="prose prose-indigo dark:prose-invert max-w-none text-xs text-gray-600 dark:text-zinc-400 space-y-6 leading-relaxed font-medium">
        <section className="space-y-2">
          <h2 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">1. Information We Track</h2>
          <p>
            When you click on products listed on Me Shopping Zone, we automatically log click telemetry (product ID, timestamp, and anonymous referrer) to help the administration audit the performance of product banners and listings. This click telemetry is stored securely in our database and does not contain personal names, physical addresses, or financial data.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">2. Cookie Policy</h2>
          <p>
            We use local caching (localStorage) to store your preferred UI theme (Light/Dark mode) and keep your customer login session active. When you navigate to partner sites through affiliate links, they may set third-party tracking cookies to award conversion credits to this aggregator.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">3. Affiliate Disclosure</h2>
          <p>
            Me Shopping Zone is an independent shopping portal. Some of the products displayed here contain affiliate tracking codes, meaning we earn a small referral commission if you complete a final purchase on the partner store after redirecting. This does not change the price you pay.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">4. Contacting Us</h2>
          <p>
            For privacy audits, GDPR deletion requests, or data clearance, please write to us at support@meshopping.com.
          </p>
        </section>
      </div>
    </div>
  );
};
