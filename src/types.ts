/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  brand: string;
  description: string;
  price: number;
  offer_price: number;
  discount: number; // e.g. 15 for 15% off
  image_url: string;
  category_id: string;
  rating: number;
  affiliate_link: string;
  specifications: string; // JSON or key-value text
  created_at?: string;
  is_trending?: boolean;
  is_deal?: boolean;
}

export interface Category {
  id: string;
  name: string;
  image_url: string;
  created_at?: string;
}

export interface Banner {
  id: string;
  image_url: string;
  redirect_link: string;
  sort_order: number;
  created_at?: string;
}

export interface WishlistItem {
  id: string;
  user_id: string;
  product_id: string;
  created_at?: string;
}

export interface ClickTracker {
  id: string;
  product_id: string;
  clicked_at: string;
  user_id?: string;
  ip_country?: string;
}

export interface UserProfile {
  id: string;
  email: string;
  role: 'admin' | 'user';
  name?: string;
}
