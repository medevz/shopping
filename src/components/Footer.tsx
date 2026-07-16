/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Facebook, Twitter, Instagram, ArrowUpRight, ShieldCheck, Mail, Phone, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Footer: React.FC = () => {
  const { categories, setSelectedCategory } = useApp();

  const handleCategoryClick = (catId: string) => {
    setSelectedCategory(catId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-gray-300 dark:bg-black dark:text-zinc-400 border-t border-gray-800" id="app-footer">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4 sm:grid-cols-2">
          
          {/* Brand Info */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-pink-500 via-purple-600 to-indigo-600 shadow-lg shadow-indigo-500/20">
                <ShoppingBag className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white">
                Me<span className="text-indigo-400">Shop</span> Zone
              </span>
            </div>
            <p className="text-sm leading-relaxed text-gray-400 dark:text-zinc-500">
              Discover the finest handcrafted deals, trending gadgets, and premium fashion curated directly for your lifestyle. We connect you with top affiliates seamlessly.
            </p>
            <div className="flex gap-3 mt-2">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="rounded-xl bg-gray-800 p-2 text-gray-400 hover:bg-indigo-600 hover:text-white transition-all duration-300">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="rounded-xl bg-gray-800 p-2 text-gray-400 hover:bg-indigo-600 hover:text-white transition-all duration-300">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="rounded-xl bg-gray-800 p-2 text-gray-400 hover:bg-indigo-600 hover:text-white transition-all duration-300">
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Shop (Categories) */}
          <div>
            <h3 className="text-sm font-bold tracking-wider text-white uppercase mb-4">Shop Categories</h3>
            <ul className="space-y-2 text-sm">
              {categories.slice(0, 5).map((cat) => (
                <li key={cat.id}>
                  <Link
                    to="/"
                    onClick={() => handleCategoryClick(cat.id)}
                    className="hover:text-white flex items-center gap-1 group text-gray-400 dark:text-zinc-500 transition-colors"
                  >
                    <span>{cat.name}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 -translate-y-0.5 group-hover:opacity-100 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Information */}
          <div>
            <h3 className="text-sm font-bold tracking-wider text-white uppercase mb-4">Company Info</h3>
            <ul className="space-y-2 text-sm text-gray-400 dark:text-zinc-500">
              <li><Link to="/about" className="hover:text-white transition-colors">About Me Shopping</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">Frequently Asked Questions</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Support</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link></li>
            </ul>
          </div>

          {/* Support / Contact details */}
          <div>
            <h3 className="text-sm font-bold tracking-wider text-white uppercase mb-4">Get in Touch</h3>
            <ul className="space-y-3 text-sm text-gray-400 dark:text-zinc-500">
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-indigo-400 flex-shrink-0" />
                <span>122 Tech Park, Bangalore, India</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-indigo-400 flex-shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-indigo-400 flex-shrink-0" />
                <a href="mailto:support@meshopping.com" className="hover:text-white transition-colors">support@meshopping.com</a>
              </li>
              <li className="pt-2 border-t border-gray-800">
                <div className="flex items-center gap-1.5 text-xs text-indigo-400 font-semibold">
                  <ShieldCheck className="h-4 w-4" />
                  <span>100% Certified Affiliate Deals</span>
                </div>
              </li>
            </ul>
          </div>

        </div>

        <div className="mt-12 border-t border-gray-800 pt-8 text-center sm:flex sm:justify-between sm:text-left">
          <p className="text-xs text-gray-500 dark:text-zinc-600">
            &copy; {new Date().getFullYear()} Me Shopping Zone. All rights reserved. Built with premium Glassmorphism design elements.
          </p>
          <p className="mt-2 text-xs text-gray-500 dark:text-zinc-600 sm:mt-0">
            Disclaimer: As an associate, we earn from qualifying purchases redirecting through links.
          </p>
        </div>
      </div>
    </footer>
  );
};
