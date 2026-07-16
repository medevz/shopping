/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert('Please fill out the required fields.');
      return;
    }
    setIsSent(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-10" id="contact-page">
      <div className="text-center space-y-3">
        <h1 className="text-3xl font-black tracking-tight text-gray-900 dark:text-white sm:text-4xl">
          Get in Touch With Us
        </h1>
        <p className="mx-auto max-w-lg text-sm text-gray-500 dark:text-zinc-400">
          Have questions about affiliate partnerships, listings, or advertising? Send us a message, and we'll reply within 24 hours.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-4">
        {/* Left Column: Contact details */}
        <div className="md:col-span-5 space-y-6">
          <div className="rounded-2xl border border-gray-100 bg-white/50 p-6 dark:border-zinc-800 dark:bg-zinc-900/30 space-y-5">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Direct Support</h3>
            
            <div className="flex gap-3">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 dark:text-zinc-500">Mailing Address</p>
                <p className="text-sm font-semibold text-gray-800 dark:text-zinc-300">122 Tech Park, Bangalore, India</p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 dark:text-zinc-500">Hotline Phone</p>
                <p className="text-sm font-semibold text-gray-800 dark:text-zinc-300">+91 98765 43210</p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 dark:text-zinc-500">Email Address</p>
                <p className="text-sm font-semibold text-gray-800 dark:text-zinc-300">support@meshopping.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Contact form */}
        <div className="md:col-span-7">
          <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-md dark:border-zinc-800 dark:bg-zinc-900">
            {isSent ? (
              <div className="text-center py-8 space-y-4">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-500 dark:bg-emerald-950/20 dark:text-emerald-400">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-black text-gray-900 dark:text-white">Message Dispatched!</h3>
                <p className="text-sm text-gray-500 dark:text-zinc-400 max-w-sm mx-auto leading-relaxed">
                  Thanks for reaching out! We have successfully cached your request. Our partnerships representative will respond to your registered email soon.
                </p>
                <button
                  onClick={() => setIsSent(false)}
                  className="rounded-xl border border-gray-200 px-4 py-2 text-xs font-bold text-gray-700 hover:bg-gray-50 dark:border-zinc-800 dark:text-zinc-300"
                >
                  Submit Another Query
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" id="contact-form">
                <h3 className="text-lg font-black text-gray-900 dark:text-white mb-2">Send Us an Inquiry</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-500 dark:text-zinc-400">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 px-3 text-sm text-gray-900 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                      placeholder="e.g. Rahul Sharma"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-500 dark:text-zinc-400">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 px-3 text-sm text-gray-900 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                      placeholder="e.g. rahul@example.com"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 dark:text-zinc-400">Subject</label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 px-3 text-sm text-gray-900 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                    placeholder="e.g. Listing partnerships request"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 dark:text-zinc-400">Your Message *</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 px-3 text-sm text-gray-900 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                    placeholder="Describe your request in detail..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex h-11 items-center justify-center gap-1.5 rounded-xl bg-indigo-600 text-sm font-bold text-white shadow-md hover:bg-indigo-700"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
