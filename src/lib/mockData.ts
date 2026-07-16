/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Category, Banner } from '../types';

export const INITIAL_CATEGORIES: Category[] = [
  {
    id: 'cat-electronics',
    name: 'Electronics',
    image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'cat-fashion',
    name: 'Fashion & Style',
    image_url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'cat-home',
    name: 'Home & Living',
    image_url: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'cat-gadgets',
    name: 'Smart Gadgets',
    image_url: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'cat-beauty',
    name: 'Beauty & Wellness',
    image_url: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=300&q=80',
  },
];

export const INITIAL_BANNERS: Banner[] = [
  {
    id: 'banner-1',
    image_url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&h=400&q=80',
    redirect_link: '/category/cat-fashion',
    sort_order: 1,
  },
  {
    id: 'banner-2',
    image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&h=400&q=80',
    redirect_link: '/product/prod-airpods',
    sort_order: 2,
  },
  {
    id: 'banner-3',
    image_url: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1200&h=400&q=80',
    redirect_link: '/category/cat-gadgets',
    sort_order: 3,
  },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-watch',
    name: 'Futura Chrono Smartwatch v4',
    brand: 'Futura',
    description: 'Track your fitness, sleep, heart rate, and notifications in real-time. Elegant circular design with premium metallic alloy casing and premium silicone straps.',
    price: 199.99,
    offer_price: 129.99,
    discount: 35,
    image_url: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=600&q=80',
    category_id: 'cat-gadgets',
    rating: 4.8,
    affiliate_link: 'https://amazon.com',
    specifications: JSON.stringify([
      { name: 'Display', value: '1.43-inch AMOLED Always-on' },
      { name: 'Battery Life', value: 'Up to 10 Days' },
      { name: 'Water Resistance', value: '5ATM Swimproof' },
      { name: 'Sensors', value: 'SpO2 Heart Rate, Accelerometer, Gyroscope' }
    ]),
    is_trending: true,
    is_deal: true,
  },
  {
    id: 'prod-headphones',
    name: 'Acoustic Max Wireless ANC Headphones',
    brand: 'SonicWave',
    description: 'Immerse yourself in high-fidelity audio. Advanced active noise cancellation technology ensures distraction-free listening for work or leisure.',
    price: 299.99,
    offer_price: 189.99,
    discount: 37,
    image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
    category_id: 'cat-electronics',
    rating: 4.7,
    affiliate_link: 'https://amazon.com',
    specifications: JSON.stringify([
      { name: 'Audio Driver', value: '40mm Custom Dynamic' },
      { name: 'Noise Cancellation', value: 'Hybrid ANC with 4 Mics' },
      { name: 'Battery Life', value: 'Up to 40 Hours' },
      { name: 'Connectivity', value: 'Bluetooth 5.3 & AUX' }
    ]),
    is_trending: true,
    is_deal: false,
  },
  {
    id: 'prod-jacket',
    name: 'Classic Vintage Leather Biker Jacket',
    brand: 'Wanderlust',
    description: 'Premium quality distressed cowhide leather jacket. Timeless asymmetrical double-breasted zipper design. Perfect for statement fashion or casual streetwear.',
    price: 159.99,
    offer_price: 119.99,
    discount: 25,
    image_url: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80',
    category_id: 'cat-fashion',
    rating: 4.5,
    affiliate_link: 'https://myntra.com',
    specifications: JSON.stringify([
      { name: 'Material', value: '100% Full-grain Leather' },
      { name: 'Lining', value: 'Soft Polyester Quilted' },
      { name: 'Hardware', value: 'YKK Stainless Zippers' },
      { name: 'Pockets', value: '3 Outer Zipper, 2 Inner Chest' }
    ]),
    is_trending: false,
    is_deal: true,
  },
  {
    id: 'prod-fryer',
    name: 'AeroCrisp Pro Digital Air Fryer',
    brand: 'KitchenLux',
    description: 'Cook your favorite meals using up to 85% less oil than traditional frying. High-speed 360-degree heat circulation technology ensures crisp, tender, and juicy results.',
    price: 120.00,
    offer_price: 89.00,
    discount: 26,
    image_url: 'https://images.unsplash.com/photo-1621972750749-0fbb1abb7736?auto=format&fit=crop&w=600&q=80',
    category_id: 'cat-home',
    rating: 4.9,
    affiliate_link: 'https://amazon.com',
    specifications: JSON.stringify([
      { name: 'Capacity', value: '5.8 Quarts (5.5 Liters)' },
      { name: 'Power', value: '1700W Rapid Heating' },
      { name: 'Presets', value: '8 Smart Touch Presets' },
      { name: 'Cleaning', value: 'Dishwasher Safe Nonstick Basket' }
    ]),
    is_trending: true,
    is_deal: true,
  },
  {
    id: 'prod-sneakers',
    name: 'Stratus Flyknit Athletic Running Shoes',
    brand: 'Stride',
    description: 'Ultra-lightweight breathable sneakers with high-responsive foam midsoles. Delivers supreme comfort, arch support, and bounce during long runs or urban walks.',
    price: 110.00,
    offer_price: 79.99,
    discount: 27,
    image_url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80',
    category_id: 'cat-fashion',
    rating: 4.6,
    affiliate_link: 'https://flipkart.com',
    specifications: JSON.stringify([
      { name: 'Upper Material', value: 'Flyknit Breathable Mesh' },
      { name: 'Midsole', value: 'Ultra-responsive Responsive Foam' },
      { name: 'Outsole', value: 'Carbon Rubber Traction Grid' },
      { name: 'Weight', value: '240 grams (Size 9)' }
    ]),
    is_trending: false,
    is_deal: false,
  },
  {
    id: 'prod-backpack',
    name: 'OmniPack Nomad Waterproof Tech Backpack',
    brand: 'Wanderlust',
    description: 'Crafted with premium high-density waterproof nylon, featuring specialized sleeves for 16-inch laptops, iPad, and multiple hidden security pockets. Integrated USB port.',
    price: 85.00,
    offer_price: 55.00,
    discount: 35,
    image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80',
    category_id: 'cat-fashion',
    rating: 4.7,
    affiliate_link: 'https://amazon.com',
    specifications: JSON.stringify([
      { name: 'Volume', value: '28 Liters Expandable' },
      { name: 'Laptop Sleeve', value: 'Fits up to 16" MacBook Pro' },
      { name: 'Water Resistance', value: 'IPX4 Rain Resistant Shield' },
      { name: 'USB Charger Port', value: 'Built-in pass-through port' }
    ]),
    is_trending: false,
    is_deal: true,
  }
];
