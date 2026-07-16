/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Search, 
  Heart, 
  Menu, 
  X, 
  Sun, 
  Moon, 
  Database, 
  ShieldCheck, 
  ShoppingBag,
  Home as HomeIcon,
  HelpCircle,
  Mail,
  Info,
  Bell,
  Percent,
  User,
  Tag
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Navbar: React.FC = () => {
  const { 
    wishlist, 
    theme, 
    toggleTheme, 
    searchQuery, 
    setSearchQuery, 
    isSandbox,
    setSelectedCategory
  } = useApp();

  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, title: '🔥 Huge Discount Released!', text: 'Save massive 35% on smart wearables & tablets using voucher GADGET35 on our brand new Offers page!', read: false, time: 'Just now' },
    { id: 2, title: '⚡ Flash Sale Dropped', text: 'Premium athletic gear series is down to $49.00 for the next 4 hours only!', read: false, time: '1 hour ago' },
    { id: 3, title: '🎁 Welcome Bonus Gift', text: 'You unlocked permanent free shipping on curated luxury fashion accessories!', read: true, time: '1 day ago' }
  ]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const toggleRead = (id: number) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n))
    );
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    if (window.location.pathname !== '/') {
      navigate('/');
    }
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory(null);
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-200/50 bg-white/75 backdrop-blur-md transition-colors duration-300 dark:border-zinc-800/50 dark:bg-zinc-900/75" id="nav-container">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Link 
              to="/" 
              onClick={clearFilters}
              className="flex items-center gap-2"
              id="nav-logo-link"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-pink-500 via-purple-600 to-indigo-600 shadow-lg shadow-indigo-500/20">
                <ShoppingBag className="h-5 w-5 text-white" />
              </div>
              <span className="bg-gradient-to-r from-gray-900 via-indigo-950 to-purple-900 bg-clip-text text-xl font-extrabold tracking-tight dark:from-white dark:via-zinc-100 dark:to-zinc-300">
                Me<span className="text-indigo-600 dark:text-indigo-400">Shop</span>
              </span>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-5 text-xs font-black tracking-wider uppercase text-gray-500 dark:text-zinc-400 ml-6">
              <Link to="/" onClick={clearFilters} className="hover:text-indigo-600 dark:hover:text-indigo-400">Home</Link>
              <Link to="/offers" className="hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center gap-1">
                <Tag className="h-3.5 w-3.5" /> Offers
              </Link>
              <Link to="/profile" className="hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center gap-1">
                <User className="h-3.5 w-3.5" /> Profile
              </Link>
            </div>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden flex-1 max-w-xs xl:max-w-md mx-4 lg:block">
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400 dark:text-zinc-500">
                <Search className="h-4 w-4" />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Search premium products, brands..."
                className="w-full rounded-2xl border border-gray-200 bg-gray-50 py-2 pl-10 pr-4 text-sm text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-700 dark:bg-zinc-800/50 dark:text-white dark:placeholder-zinc-500 dark:focus:border-indigo-400 dark:focus:bg-zinc-800"
                id="desktop-search-input"
              />
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-3">
            {/* Connection Indicator */}
            <div className="hidden lg:flex items-center">
              {isSandbox ? (
                <div 
                  className="flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 dark:border-amber-900/30 dark:bg-amber-950/20 dark:text-amber-400"
                  title="Running locally via Sandbox mode. Add real Supabase keys to connect live."
                >
                  <Database className="h-3.5 w-3.5 animate-pulse" />
                  <span>Sandbox Mode</span>
                </div>
              ) : (
                <div 
                  className="flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:border-emerald-900/30 dark:bg-emerald-950/20 dark:text-emerald-400"
                  title="Connected to live Supabase database"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Supabase Connected</span>
                </div>
              )}
            </div>

            {/* Notification Bell Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsNotificationOpen(!isNotificationOpen)}
                className="relative rounded-xl p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900 focus:outline-none dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
                aria-label="Toggle notifications"
                id="notifications-toggle-btn"
              >
                <Bell className="h-5 w-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-indigo-600 text-[9px] font-bold text-white ring-2 ring-white dark:ring-zinc-900 animate-bounce">
                    {unreadCount}
                  </span>
                )}
              </button>

              {isNotificationOpen && (
                <div className="absolute right-0 mt-2 w-80 origin-top-right rounded-3xl border border-gray-100 bg-white/95 backdrop-blur-md p-4 shadow-xl ring-1 ring-black/5 dark:border-zinc-800 dark:bg-zinc-900/95 z-50 animate-in fade-in slide-in-from-top-3" id="notifications-dropdown-menu">
                  <div className="flex items-center justify-between border-b border-gray-105 pb-3 dark:border-zinc-800">
                    <h3 className="text-xs font-black uppercase tracking-wider text-gray-850 dark:text-white flex items-center gap-1.5">
                      <Bell className="h-4 w-4 text-indigo-500 animate-pulse" /> Notifications
                    </h3>
                    {unreadCount > 0 && (
                      <button
                        onClick={markAllAsRead}
                        className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                      >
                        Mark all read
                      </button>
                    )}
                  </div>

                  <div className="mt-3 divide-y divide-gray-100 dark:divide-zinc-850 max-h-60 overflow-y-auto space-y-1">
                    {notifications.map((notif) => (
                      <div
                        key={notif.id}
                        onClick={() => toggleRead(notif.id)}
                        className={`py-3 px-2 cursor-pointer hover:bg-gray-50/50 dark:hover:bg-zinc-850/50 rounded-xl transition-all ${!notif.read ? 'bg-indigo-50/30 dark:bg-indigo-950/10' : ''}`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <h4 className={`text-xs font-bold leading-snug ${!notif.read ? 'text-gray-950 dark:text-white' : 'text-gray-400 dark:text-zinc-500'}`}>
                            {notif.title}
                          </h4>
                          <span className="text-[8px] font-bold text-gray-400 dark:text-zinc-500 shrink-0 mt-0.5">{notif.time}</span>
                        </div>
                        <p className="text-[10px] text-gray-500 dark:text-zinc-400 leading-snug mt-1">
                          {notif.text}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 pt-3 border-t border-gray-100 dark:border-zinc-850 text-center">
                    <Link
                      to="/offers"
                      onClick={() => setIsNotificationOpen(false)}
                      className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 hover:underline uppercase tracking-wider"
                    >
                      View Active Rewards Coupons
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Dark Mode Switcher */}
            <button
              onClick={toggleTheme}
              className="rounded-xl p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900 focus:outline-none dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
              aria-label="Toggle dark mode"
              id="theme-toggle-btn"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            {/* Wishlist Link */}
            <Link
              to="/wishlist"
              className="relative rounded-xl p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900 focus:outline-none dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white mr-1"
              id="wishlist-link"
            >
              <Heart className="h-5 w-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-pink-500 text-[10px] font-bold text-white ring-2 ring-white dark:ring-zinc-900">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Guest Profile Button Link */}
            <Link
              to="/profile"
              className="hidden sm:flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-50/50 px-3 py-1.5 hover:bg-gray-100 dark:border-zinc-800 dark:bg-zinc-850/50 dark:hover:bg-zinc-800 transition-all ml-1"
              id="desktop-profile-btn"
            >
              <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400 text-xs">
                {localStorage.getItem('m_guest_avatar') || '⚡'}
              </div>
              <span className="text-xs font-black text-gray-800 dark:text-zinc-200 max-w-[90px] truncate">
                Profile
              </span>
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="rounded-xl p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900 focus:outline-none lg:hidden dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
              id="mobile-menu-btn"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Search & Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="border-t border-gray-100 bg-white px-4 py-4 dark:border-zinc-800 dark:bg-zinc-900 lg:hidden" id="mobile-menu-overlay">
          {/* Mobile Search input */}
          <div className="relative mb-4">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400 dark:text-zinc-500">
              <Search className="h-4 w-4" />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search products..."
              className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2 pl-10 pr-4 text-sm text-gray-900 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
              id="mobile-search-input"
            />
          </div>

          {/* Quick Info Bar for Sandbox */}
          <div className="mb-4">
            {isSandbox ? (
              <div className="flex items-center justify-between gap-1 rounded-xl bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-700 dark:bg-amber-950/20 dark:text-amber-400">
                <span className="flex items-center gap-1"><Database className="h-3.5 w-3.5" /> Sandbox Mode</span>
                <span className="font-normal opacity-85">Using Local Cache</span>
              </div>
            ) : (
              <div className="flex items-center justify-between gap-1 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400">
                <span className="flex items-center gap-1"><ShieldCheck className="h-3.5 w-3.5" /> Supabase Connected</span>
                <span className="font-normal opacity-85">Live sync</span>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <Link
              to="/"
              onClick={() => { clearFilters(); setIsMobileMenuOpen(false); }}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              <HomeIcon className="h-4 w-4" />
              <span>Home</span>
            </Link>
            <Link
              to="/wishlist"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              <Heart className="h-4 w-4 text-pink-500" />
              <span>Wishlist ({wishlist.length})</span>
            </Link>
            <Link
              to="/offers"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              <Tag className="h-4 w-4 text-indigo-500" />
              <span>Offers & Coupons</span>
            </Link>
            <Link
              to="/profile"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              <User className="h-4 w-4 text-emerald-500" />
              <span>My Profile ({localStorage.getItem('m_guest_avatar') || '⚡'})</span>
            </Link>
            <Link
              to="/about"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              <Info className="h-4 w-4" />
              <span>About Us</span>
            </Link>
            <Link
              to="/faq"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              <HelpCircle className="h-4 w-4" />
              <span>FAQs</span>
            </Link>
            <Link
              to="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              <Mail className="h-4 w-4" />
              <span>Contact</span>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};
