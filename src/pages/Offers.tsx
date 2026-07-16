/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Ticket, 
  Copy, 
  Check, 
  Sparkles, 
  Clock, 
  Percent, 
  ShoppingBag, 
  ArrowRight,
  Gift,
  AlertCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface Coupon {
  code: string;
  discount: string;
  description: string;
  category: string;
  expires: string;
  terms: string;
  color: string;
}

const DEALS: Coupon[] = [
  {
    code: 'GADGET35',
    discount: '35% OFF',
    description: 'Save big on all smart electronics, tablets, wireless audio, and premium accessories.',
    category: 'Electronics',
    expires: 'In 3 days',
    terms: 'Min. purchase of $75. Valid on selected affiliate stores.',
    color: 'from-pink-500 to-rose-600'
  },
  {
    code: 'SHOE20',
    discount: '20% OFF',
    description: 'Get extra savings on high-quality sport shoes, luxury leather boots, and active footwear.',
    category: 'Footwear',
    expires: 'In 5 days',
    terms: 'No minimum order required. Cannot be combined with other offers.',
    color: 'from-indigo-500 to-purple-600'
  },
  {
    code: 'KITCHEN40',
    discount: '40% OFF',
    description: 'Transform your home dining experience with premium smart fryers and appliance upgrades.',
    category: 'Home & Living',
    expires: 'Ends tonight',
    terms: 'Applicable on trending kitchen appliances. Max discount up to $150.',
    color: 'from-amber-500 to-orange-600'
  },
  {
    code: 'MEGOLD50',
    discount: '$50 CASHBACK',
    description: 'Premium flat rebate on luxury watches, gold-plated jewelry, and diamond-cut collections.',
    category: 'Accessories',
    expires: 'In 1 week',
    terms: 'Valid on gold tier affiliate partners only. Verification required.',
    color: 'from-emerald-500 to-teal-600'
  },
  {
    code: 'FREEGLIDE',
    discount: 'FREE SHIPPING',
    description: 'Get absolute zero shipping costs on all clothing collections and premium apparel items.',
    category: 'Fashion',
    expires: 'Permanent',
    terms: 'Applies automatically during redirection step. No minimum quantity.',
    color: 'from-blue-500 to-cyan-600'
  },
  {
    code: 'DEALMAX',
    discount: '15% EXTRA',
    description: 'Stackable bonus discount code for any item currently flagged under Lightning Deals.',
    category: 'All Categories',
    expires: 'In 2 days',
    terms: 'Applicable exclusively to items on Today\'s lightning catalog.',
    color: 'from-purple-600 to-indigo-700'
  }
];

export const Offers: React.FC = () => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => {
      setCopiedCode(null);
    }, 2000);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-10 min-h-[75vh]" id="offers-page-root">
      
      {/* Page Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-gray-950 via-slate-900 to-indigo-950 p-8 text-white shadow-xl dark:border dark:border-zinc-800">
        <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="absolute left-1/3 bottom-0 h-32 w-32 rounded-full bg-pink-500/5 blur-2xl" />
        
        <div className="relative max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/15 px-3 py-1 text-xs font-bold text-indigo-400">
            <Sparkles className="h-3.5 w-3.5 animate-pulse" />
            <span>Premium Zone Rewards</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
            Active Promo Codes & Deals
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            Copy premium merchant promo codes before clicking <strong>Buy Now</strong>. Use them at the checkout page of our trusted affiliate partners to unlock maximum rewards.
          </p>
        </div>
      </div>

      {/* Grid of Offers */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {DEALS.map((coupon, idx) => {
          const isCopied = copiedCode === coupon.code;
          return (
            <motion.div
              key={coupon.code}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-gray-100 bg-white/70 backdrop-blur-md p-6 shadow-sm hover:shadow-lg dark:border-zinc-800/60 dark:bg-zinc-900/40 transition-all duration-300"
              id={`coupon-card-${coupon.code}`}
            >
              <div className="space-y-4">
                {/* Header of card */}
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 px-2.5 py-1 rounded-lg">
                    {coupon.category}
                  </span>
                  <div className="flex items-center gap-1 text-[10px] font-bold text-gray-400 dark:text-zinc-500">
                    <Clock className="h-3 w-3" />
                    <span>{coupon.expires}</span>
                  </div>
                </div>

                {/* Offer Details */}
                <div className="space-y-1.5">
                  <h3 className={`text-2xl font-black bg-gradient-to-r ${coupon.color} bg-clip-text text-transparent`}>
                    {coupon.discount}
                  </h3>
                  <p className="text-xs font-bold text-gray-800 dark:text-zinc-200">
                    Promo code for our elite curators
                  </p>
                  <p className="text-xs text-gray-500 dark:text-zinc-400 leading-relaxed">
                    {coupon.description}
                  </p>
                </div>
              </div>

              {/* Copy Promo Code Action Box */}
              <div className="mt-6 pt-4 border-t border-dashed border-gray-100 dark:border-zinc-800 space-y-3">
                <div className="flex items-center justify-between bg-gray-50 dark:bg-zinc-850 p-2.5 rounded-xl border border-gray-200/50 dark:border-zinc-800/60">
                  <code className="text-xs font-black font-mono text-gray-800 dark:text-zinc-100 tracking-wider">
                    {coupon.code}
                  </code>
                  <button
                    onClick={() => handleCopy(coupon.code)}
                    className={`flex h-8 items-center gap-1 px-3 rounded-lg text-[10px] font-extrabold tracking-wide uppercase transition-all duration-200 ${isCopied ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/10' : 'bg-indigo-600 hover:bg-indigo-700 text-white'}`}
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Terms and conditions info */}
                <div className="flex items-start gap-1 text-[9px] text-gray-400 dark:text-zinc-500 leading-snug">
                  <AlertCircle className="h-3 w-3 shrink-0 text-gray-300 mt-0.5" />
                  <span>{coupon.terms}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Featured Redirection Tip */}
      <div className="rounded-3xl border border-indigo-100 bg-indigo-50/30 p-6 dark:border-indigo-950/20 dark:bg-indigo-950/10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex gap-4 items-start">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500 text-white shadow-lg shrink-0">
            <Gift className="h-6 w-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              How do these affiliate promo coupons work?
            </h3>
            <p className="text-xs text-slate-500 dark:text-zinc-400 max-w-xl leading-relaxed">
              When you click the "Buy Now" affiliate button, we launch the official product listing on our partner portal. Simply paste the copied promo code into their checkout voucher system to receive the premium cash benefits immediately.
            </p>
          </div>
        </div>
        <Link
          to="/"
          className="flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-4 py-2.5 shadow-lg shadow-indigo-600/10 transition-all shrink-0"
        >
          <span>Browse Products Now</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

    </div>
  );
};
