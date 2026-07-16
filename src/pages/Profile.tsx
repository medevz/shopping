/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { motion } from 'motion/react';
import { 
  User, 
  Settings, 
  Activity, 
  Heart, 
  Flame, 
  Sparkles, 
  ExternalLink, 
  Clock, 
  Compass, 
  Moon, 
  Sun, 
  Layout, 
  Award,
  Trash2
} from 'lucide-react';
import { Link } from 'react-router-dom';

const AVATARS = [
  '⚡', '💎', '🔥', '👑', '🚀', '⭐', '🍀', '🎯', '🎧', '🎮'
];

export const Profile: React.FC = () => {
  const { 
    currentUser, 
    updateProfile, 
    wishlist, 
    clicks, 
    products, 
    theme, 
    toggleTheme 
  } = useApp();

  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(currentUser?.name || 'Guest Shopper');
  const [editedEmail, setEditedEmail] = useState(currentUser?.email || 'guest@meshoppingzone.com');
  const [selectedAvatar, setSelectedAvatar] = useState(() => {
    return localStorage.getItem('m_guest_avatar') || '⚡';
  });

  const [layoutDensity, setLayoutDensity] = useState(() => {
    return localStorage.getItem('m_layout_density') || 'standard';
  });

  const handleSave = () => {
    updateProfile({
      name: editedName,
      email: editedEmail
    });
    setIsEditing(false);
  };

  const handleAvatarSelect = (avatar: string) => {
    setSelectedAvatar(avatar);
    localStorage.setItem('m_guest_avatar', avatar);
  };

  const handleLayoutDensityChange = (density: string) => {
    setLayoutDensity(density);
    localStorage.setItem('m_layout_density', density);
  };

  // Compute product details for clicks history
  const clickedProducts = useMemo(() => {
    const productMap = new Map(products.map((p) => [p.id, p]));
    return clicks
      .map((clk) => ({
        ...clk,
        product: productMap.get(clk.product_id)
      }))
      .filter((item) => item.product !== undefined)
      .slice(0, 5); // display top 5 recents
  }, [clicks, products]);

  // Analyze brand affinity (most clicked brand)
  const brandAffinity = useMemo(() => {
    const brandCounts: { [key: string]: number } = {};
    clicks.forEach((clk) => {
      const prod = products.find((p) => p.id === clk.product_id);
      if (prod) {
        brandCounts[prod.brand] = (brandCounts[prod.brand] || 0) + 1;
      }
    });

    let topBrand = 'None';
    let maxCount = 0;
    Object.entries(brandCounts).forEach(([brand, count]) => {
      if (count > maxCount) {
        maxCount = count;
        topBrand = brand;
      }
    });

    return { name: topBrand, count: maxCount };
  }, [clicks, products]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 space-y-8 min-h-[75vh]" id="profile-page-root">
      
      {/* Profile Jumbotron Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-gray-950 via-slate-900 to-indigo-950 p-6 md:p-8 text-white shadow-xl dark:border dark:border-zinc-800">
        <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl" />
        
        <div className="relative flex flex-col sm:flex-row items-center gap-6 z-10 text-center sm:text-left">
          {/* Custom Avatar selector or display */}
          <div className="flex flex-col items-center gap-2">
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white/10 border border-white/20 text-4xl shadow-xl backdrop-blur-md">
              {selectedAvatar}
            </div>
            <span className="text-[10px] font-black tracking-widest text-indigo-300 uppercase">
              Guest Rank
            </span>
          </div>

          <div className="space-y-1.5 flex-1">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 justify-center sm:justify-start">
              <h1 className="text-2xl md:text-3xl font-black tracking-tight">
                {currentUser?.name || 'Guest Shopper'}
              </h1>
              <span className="inline-flex max-w-fit mx-auto sm:mx-0 items-center rounded-full bg-indigo-500/15 px-2.5 py-0.5 text-[9px] font-extrabold text-indigo-300 tracking-wider uppercase">
                Zone Explorer
              </span>
            </div>
            <p className="text-xs text-slate-300 font-mono">
              {currentUser?.email || 'guest@meshoppingzone.com'}
            </p>
            <p className="text-[11px] text-slate-400">
              Persistent Guest Session ID: <code className="font-mono bg-white/5 px-1 py-0.5 rounded">{currentUser?.id || 'guest-unknown'}</code>
            </p>
          </div>

          {/* Edit settings Toggle */}
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 px-4 py-2 text-xs font-bold transition-all"
          >
            {isEditing ? 'View Analytics' : 'Modify Profile'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        
        {/* Left Stats Section */}
        <div className="md:col-span-1 space-y-6">
          <div className="p-6 rounded-3xl border border-gray-100 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900 space-y-5">
            <h3 className="text-sm font-black uppercase tracking-wider text-gray-700 dark:text-zinc-300 flex items-center gap-1.5">
              <Activity className="h-4 w-4 text-indigo-500" /> Interactive Metrics
            </h3>

            {/* Micro Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-pink-50/50 dark:bg-pink-950/10 border border-pink-100/40 dark:border-pink-950/20 text-center">
                <Heart className="h-5 w-5 text-pink-500 mx-auto mb-1" />
                <span className="block text-xl font-black font-mono text-gray-800 dark:text-white">
                  {wishlist.length}
                </span>
                <span className="text-[10px] text-gray-400 dark:text-zinc-500 uppercase font-bold tracking-wider">
                  Wishlisted
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/10 border border-indigo-100/40 dark:border-indigo-950/20 text-center">
                <Flame className="h-5 w-5 text-indigo-500 mx-auto mb-1" />
                <span className="block text-xl font-black font-mono text-gray-800 dark:text-white">
                  {clicks.length}
                </span>
                <span className="text-[10px] text-gray-400 dark:text-zinc-500 uppercase font-bold tracking-wider">
                  Redirect Clicks
                </span>
              </div>
            </div>

            {/* Brand Affinity Meter */}
            <div className="p-4 rounded-2xl bg-amber-50/50 dark:bg-amber-950/10 border border-amber-100/40 dark:border-amber-950/20">
              <span className="text-[10px] font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-widest block">
                Brand Affinity
              </span>
              <span className="block text-lg font-black text-amber-700 dark:text-amber-400 capitalize mt-1.5">
                {brandAffinity.name}
              </span>
              <p className="text-[10px] text-gray-500 dark:text-zinc-400 mt-1">
                {brandAffinity.count > 0 
                  ? `Based on ${brandAffinity.count} redirection intent signals.` 
                  : 'Start clicking buy links to establish brand analytics!'}
              </p>
            </div>
          </div>
        </div>

        {/* Right Details/Editing Area */}
        <div className="md:col-span-2 space-y-6">
          {isEditing ? (
            <div className="p-6 rounded-3xl border border-gray-100 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900 space-y-6">
              <h3 className="text-sm font-black uppercase tracking-wider text-gray-700 dark:text-zinc-300 flex items-center gap-1.5">
                <Settings className="h-4 w-4 text-indigo-500" /> Modify Guest Profile Settings
              </h3>

              {/* Avatar Picker */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 dark:text-zinc-400 block">
                  Select Custom Lucky Avatar
                </label>
                <div className="flex flex-wrap gap-2 pt-1">
                  {AVATARS.map((av) => (
                    <button
                      key={av}
                      onClick={() => handleAvatarSelect(av)}
                      className={`flex h-10 w-10 items-center justify-center rounded-xl text-xl border transition-all ${selectedAvatar === av ? 'bg-indigo-50 border-indigo-500 scale-110 dark:bg-indigo-950' : 'border-gray-150 bg-gray-50/50 hover:bg-gray-100 dark:border-zinc-800 dark:bg-zinc-850'}`}
                    >
                      {av}
                    </button>
                  ))}
                </div>
              </div>

              {/* Form Input fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 dark:text-zinc-400">
                    Guest Display Name
                  </label>
                  <input
                    type="text"
                    value={editedName}
                    onChange={(e) => setEditedName(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 px-4 text-xs font-semibold text-gray-800 dark:border-zinc-800 dark:bg-zinc-850 dark:text-white"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 dark:text-zinc-400">
                    Contact Email Identifier
                  </label>
                  <input
                    type="email"
                    value={editedEmail}
                    onChange={(e) => setEditedEmail(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 px-4 text-xs font-semibold text-gray-800 dark:border-zinc-800 dark:bg-zinc-850 dark:text-white"
                  />
                </div>
              </div>

              {/* Layout Density */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 dark:text-zinc-400 block">
                  Dashboard Layout Density
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { key: 'comfortable', label: 'Comfortable', desc: 'Larger spacing' },
                    { key: 'standard', label: 'Standard', desc: 'Balanced default' },
                    { key: 'compact', label: 'Compact', desc: 'Dense grid lines' }
                  ].map((dens) => (
                    <button
                      key={dens.key}
                      onClick={() => handleLayoutDensityChange(dens.key)}
                      className={`p-3 rounded-2xl border text-left transition-all ${layoutDensity === dens.key ? 'bg-indigo-50 border-indigo-500 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-400 dark:border-indigo-950' : 'border-gray-200 dark:border-zinc-800 hover:bg-gray-50 dark:hover:bg-zinc-850 text-gray-700 dark:text-zinc-300'}`}
                    >
                      <span className="block text-xs font-bold">{dens.label}</span>
                      <span className="block text-[9px] text-gray-400 dark:text-zinc-500 mt-0.5">{dens.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Action Save/Cancel */}
              <div className="flex justify-end gap-3 pt-2">
                <button
                  onClick={() => setIsEditing(false)}
                  className="rounded-xl border border-gray-200 px-4 py-2 text-xs font-bold text-gray-500 hover:bg-gray-50 dark:border-zinc-800 dark:text-zinc-400"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="rounded-xl bg-indigo-600 px-5 py-2 text-xs font-bold text-white hover:bg-indigo-700"
                >
                  Save Changes
                </button>
              </div>
            </div>
          ) : (
            <div className="p-6 rounded-3xl border border-gray-100 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900 space-y-6">
              <h3 className="text-sm font-black uppercase tracking-wider text-gray-700 dark:text-zinc-300 flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-indigo-500" /> Recent Redirection History
              </h3>

              {clickedProducts.length === 0 ? (
                <div className="text-center py-8 flex flex-col items-center justify-center space-y-3">
                  <Compass className="h-8 w-8 text-gray-300" />
                  <p className="text-xs text-gray-400 dark:text-zinc-500">
                    No active clicks recorded. Choose any high-discount deal and click "Buy Now" to see historical logs!
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {clickedProducts.map((clk, index) => (
                    <div 
                      key={clk.id || index} 
                      className="flex items-center justify-between p-3 rounded-2xl bg-gray-50 hover:bg-gray-100/80 dark:bg-zinc-850 dark:hover:bg-zinc-800 transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <img 
                          src={clk.product?.image_url} 
                          alt={clk.product?.name} 
                          className="h-10 w-10 rounded-lg object-cover bg-white"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <span className="block text-[10px] font-extrabold uppercase tracking-widest text-indigo-500">
                            {clk.product?.brand}
                          </span>
                          <span className="block text-xs font-bold text-gray-800 dark:text-zinc-200 line-clamp-1 max-w-[220px] md:max-w-md">
                            {clk.product?.name}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <span className="text-xs font-black text-gray-950 dark:text-white font-mono">
                          ${clk.product?.offer_price.toFixed(2)}
                        </span>
                        <a 
                          href={clk.product?.affiliate_link} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700 hover:bg-indigo-200 dark:bg-indigo-900/30 dark:text-indigo-400"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
