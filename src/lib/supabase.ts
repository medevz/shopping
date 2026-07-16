/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createClient } from '@supabase/supabase-js';
import { Product, Category, Banner, WishlistItem, ClickTracker, UserProfile } from '../types';
import { INITIAL_PRODUCTS, INITIAL_CATEGORIES, INITIAL_BANNERS } from './mockData';

// Safely pull from env with fallback checks
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Detect if real Supabase keys are provided (and aren't standard placeholders)
const isSupabaseConfigured =
  supabaseUrl &&
  supabaseUrl !== 'YOUR_SUPABASE_URL' &&
  supabaseAnonKey &&
  supabaseAnonKey !== 'YOUR_SUPABASE_ANON_KEY' &&
  supabaseAnonKey !== 'MY_SUPABASE_ANON_KEY' &&
  supabaseAnonKey.length > 20; // real JWT is long

export let supabase: any = null;

if (isSupabaseConfigured) {
  try {
    supabase = createClient(supabaseUrl, supabaseAnonKey);
  } catch (error) {
    console.error('Failed to initialize Supabase client:', error);
  }
}

// Global local storage initializers if needed
const initLocalStorage = () => {
  if (!localStorage.getItem('m_products')) {
    localStorage.setItem('m_products', JSON.stringify(INITIAL_PRODUCTS));
  }
  if (!localStorage.getItem('m_categories')) {
    localStorage.setItem('m_categories', JSON.stringify(INITIAL_CATEGORIES));
  }
  if (!localStorage.getItem('m_banners')) {
    localStorage.setItem('m_banners', JSON.stringify(INITIAL_BANNERS));
  }
  if (!localStorage.getItem('m_wishlist')) {
    localStorage.setItem('m_wishlist', JSON.stringify([]));
  }
  if (!localStorage.getItem('m_clicks')) {
    localStorage.setItem('m_clicks', JSON.stringify([]));
  }
  if (!localStorage.getItem('m_users')) {
    // Seed admin account for sandbox testing
    localStorage.setItem(
      'm_users',
      JSON.stringify([
        { id: 'usr-admin', email: 'admin@meshopping.com', role: 'admin', name: 'Zone Admin' },
        { id: 'usr-demo', email: 'user@meshopping.com', role: 'user', name: 'Demo Shopper' },
      ])
    );
  }
  if (!localStorage.getItem('m_current_user')) {
    const guestId = 'guest-' + Math.random().toString(36).substring(2, 11);
    localStorage.setItem(
      'm_current_user',
      JSON.stringify({
        id: guestId,
        email: 'guest@meshoppingzone.com',
        role: 'user',
        name: 'Guest Shopper'
      })
    );
  }
};

initLocalStorage();

export const isUsingMock = !isSupabaseConfigured;

// Helper to log state
console.log(
  isUsingMock
    ? '✨ Running in Sandbox Mode with local storage persistence.'
    : '🌐 Running with Live Supabase integration.'
);

// --- SERVICES LAYER ---

// --- PRODUCTS ---
export async function getProducts(): Promise<Product[]> {
  if (supabase) {
    try {
      const { data, error } = await supabase.from('products').select('*').order('created_at', { ascending: false });
      if (!error && data) return data as Product[];
      console.warn('Supabase fetch failed, falling back to local:', error);
    } catch (e) {
      console.warn('Supabase connection error, falling back to local:', e);
    }
  }
  return JSON.parse(localStorage.getItem('m_products') || '[]');
}

export async function createProduct(product: Omit<Product, 'id'>): Promise<Product> {
  const newProduct: Product = {
    ...product,
    id: 'prod-' + Math.random().toString(36).substr(2, 9),
    created_at: new Date().toISOString(),
  };

  if (supabase) {
    try {
      const { data, error } = await supabase.from('products').insert([product]).select();
      if (!error && data && data[0]) return data[0] as Product;
      console.warn('Supabase insert failed, using local storage fallback:', error);
    } catch (e) {
      console.warn('Supabase insert error, using local storage:', e);
    }
  }

  const list = JSON.parse(localStorage.getItem('m_products') || '[]');
  list.unshift(newProduct);
  localStorage.setItem('m_products', JSON.stringify(list));
  return newProduct;
}

export async function updateProduct(id: string, product: Partial<Product>): Promise<Product> {
  if (supabase) {
    try {
      const { data, error } = await supabase.from('products').update(product).eq('id', id).select();
      if (!error && data && data[0]) return data[0] as Product;
      console.warn('Supabase update failed, using local storage fallback:', error);
    } catch (e) {
      console.warn('Supabase update error, using local storage:', e);
    }
  }

  const list = JSON.parse(localStorage.getItem('m_products') || '[]');
  const index = list.findIndex((p: Product) => p.id === id);
  if (index !== -1) {
    list[index] = { ...list[index], ...product };
    localStorage.setItem('m_products', JSON.stringify(list));
    return list[index];
  }
  throw new Error('Product not found');
}

export async function deleteProduct(id: string): Promise<boolean> {
  if (supabase) {
    try {
      const { error } = await supabase.from('products').delete().eq('id', id);
      if (!error) return true;
      console.warn('Supabase delete failed, using local storage fallback:', error);
    } catch (e) {
      console.warn('Supabase delete error, using local storage:', e);
    }
  }

  const list = JSON.parse(localStorage.getItem('m_products') || '[]');
  const filtered = list.filter((p: Product) => p.id !== id);
  localStorage.setItem('m_products', JSON.stringify(filtered));
  return true;
}


// --- CATEGORIES ---
export async function getCategories(): Promise<Category[]> {
  if (supabase) {
    try {
      const { data, error } = await supabase.from('categories').select('*').order('name');
      if (!error && data) return data as Category[];
      console.warn('Supabase categories fetch failed, local storage fallback:', error);
    } catch (e) {
      console.warn('Supabase connection error, using local:', e);
    }
  }
  return JSON.parse(localStorage.getItem('m_categories') || '[]');
}

export async function createCategory(category: Omit<Category, 'id'>): Promise<Category> {
  const newCat: Category = {
    ...category,
    id: 'cat-' + Math.random().toString(36).substr(2, 9),
    created_at: new Date().toISOString(),
  };

  if (supabase) {
    try {
      const { data, error } = await supabase.from('categories').insert([category]).select();
      if (!error && data && data[0]) return data[0] as Category;
    } catch (e) {
      console.warn('Supabase error, using local storage:', e);
    }
  }

  const list = JSON.parse(localStorage.getItem('m_categories') || '[]');
  list.push(newCat);
  localStorage.setItem('m_categories', JSON.stringify(list));
  return newCat;
}

export async function updateCategory(id: string, category: Partial<Category>): Promise<Category> {
  if (supabase) {
    try {
      const { data, error } = await supabase.from('categories').update(category).eq('id', id).select();
      if (!error && data && data[0]) return data[0] as Category;
    } catch (e) {
      console.warn('Supabase error, using local storage:', e);
    }
  }

  const list = JSON.parse(localStorage.getItem('m_categories') || '[]');
  const index = list.findIndex((c: Category) => c.id === id);
  if (index !== -1) {
    list[index] = { ...list[index], ...category };
    localStorage.setItem('m_categories', JSON.stringify(list));
    return list[index];
  }
  throw new Error('Category not found');
}

export async function deleteCategory(id: string): Promise<boolean> {
  if (supabase) {
    try {
      const { error } = await supabase.from('categories').delete().eq('id', id);
      if (!error) return true;
    } catch (e) {
      console.warn('Supabase error, using local storage:', e);
    }
  }

  const list = JSON.parse(localStorage.getItem('m_categories') || '[]');
  const filtered = list.filter((c: Category) => c.id !== id);
  localStorage.setItem('m_categories', JSON.stringify(filtered));
  return true;
}


// --- BANNERS ---
export async function getBanners(): Promise<Banner[]> {
  if (supabase) {
    try {
      const { data, error } = await supabase.from('banners').select('*').order('sort_order');
      if (!error && data) return data as Banner[];
    } catch (e) {
      console.warn('Supabase error, using local:', e);
    }
  }
  return JSON.parse(localStorage.getItem('m_banners') || '[]').sort((a: Banner, b: Banner) => a.sort_order - b.sort_order);
}

export async function createBanner(banner: Omit<Banner, 'id'>): Promise<Banner> {
  const newBanner: Banner = {
    ...banner,
    id: 'banner-' + Math.random().toString(36).substr(2, 9),
    created_at: new Date().toISOString(),
  };

  if (supabase) {
    try {
      const { data, error } = await supabase.from('banners').insert([banner]).select();
      if (!error && data && data[0]) return data[0] as Banner;
    } catch (e) {
      console.warn('Supabase error, using local storage:', e);
    }
  }

  const list = JSON.parse(localStorage.getItem('m_banners') || '[]');
  list.push(newBanner);
  localStorage.setItem('m_banners', JSON.stringify(list));
  return newBanner;
}

export async function updateBanner(id: string, banner: Partial<Banner>): Promise<Banner> {
  if (supabase) {
    try {
      const { data, error } = await supabase.from('banners').update(banner).eq('id', id).select();
      if (!error && data && data[0]) return data[0] as Banner;
    } catch (e) {
      console.warn('Supabase error, using local storage:', e);
    }
  }

  const list = JSON.parse(localStorage.getItem('m_banners') || '[]');
  const index = list.findIndex((b: Banner) => b.id === id);
  if (index !== -1) {
    list[index] = { ...list[index], ...banner };
    localStorage.setItem('m_banners', JSON.stringify(list));
    return list[index];
  }
  throw new Error('Banner not found');
}

export async function deleteBanner(id: string): Promise<boolean> {
  if (supabase) {
    try {
      const { error } = await supabase.from('banners').delete().eq('id', id);
      if (!error) return true;
    } catch (e) {
      console.warn('Supabase error, using local storage:', e);
    }
  }

  const list = JSON.parse(localStorage.getItem('m_banners') || '[]');
  const filtered = list.filter((b: Banner) => b.id !== id);
  localStorage.setItem('m_banners', JSON.stringify(filtered));
  return true;
}


// --- WISHLIST (Logged-in Users Only) ---
export async function getWishlist(userId: string): Promise<WishlistItem[]> {
  if (supabase) {
    try {
      const { data, error } = await supabase.from('wishlist').select('*').eq('user_id', userId);
      if (!error && data) return data as WishlistItem[];
    } catch (e) {
      console.warn('Supabase error, using local:', e);
    }
  }
  const list = JSON.parse(localStorage.getItem('m_wishlist') || '[]');
  return list.filter((item: WishlistItem) => item.user_id === userId);
}

export async function addToWishlist(userId: string, productId: string): Promise<WishlistItem> {
  const newItem: WishlistItem = {
    id: 'wish-' + Math.random().toString(36).substr(2, 9),
    user_id: userId,
    product_id: productId,
    created_at: new Date().toISOString(),
  };

  if (supabase) {
    try {
      const { data, error } = await supabase.from('wishlist').insert([{ user_id: userId, product_id: productId }]).select();
      if (!error && data && data[0]) return data[0] as WishlistItem;
    } catch (e) {
      console.warn('Supabase error, using local storage:', e);
    }
  }

  const list = JSON.parse(localStorage.getItem('m_wishlist') || '[]');
  // Check if already exists
  if (!list.some((item: WishlistItem) => item.user_id === userId && item.product_id === productId)) {
    list.push(newItem);
    localStorage.setItem('m_wishlist', JSON.stringify(list));
  }
  return newItem;
}

export async function removeFromWishlist(userId: string, productId: string): Promise<boolean> {
  if (supabase) {
    try {
      const { error } = await supabase.from('wishlist').delete().eq('user_id', userId).eq('product_id', productId);
      if (!error) return true;
    } catch (e) {
      console.warn('Supabase error, using local storage:', e);
    }
  }

  const list = JSON.parse(localStorage.getItem('m_wishlist') || '[]');
  const filtered = list.filter((item: WishlistItem) => !(item.user_id === userId && item.product_id === productId));
  localStorage.setItem('m_wishlist', JSON.stringify(filtered));
  return true;
}


// --- CLICK TRACKING ---
export async function trackClick(productId: string, userId?: string): Promise<ClickTracker> {
  const newClick: ClickTracker = {
    id: 'click-' + Math.random().toString(36).substr(2, 9),
    product_id: productId,
    clicked_at: new Date().toISOString(),
    user_id: userId,
  };

  if (supabase) {
    try {
      const { data, error } = await supabase.from('clicks').insert([{ product_id: productId, user_id: userId }]).select();
      if (!error && data && data[0]) return data[0] as ClickTracker;
    } catch (e) {
      console.warn('Supabase error, using local storage:', e);
    }
  }

  const list = JSON.parse(localStorage.getItem('m_clicks') || '[]');
  list.push(newClick);
  localStorage.setItem('m_clicks', JSON.stringify(list));
  return newClick;
}

export async function getClicks(): Promise<ClickTracker[]> {
  if (supabase) {
    try {
      const { data, error } = await supabase.from('clicks').select('*').order('clicked_at', { ascending: false });
      if (!error && data) return data as ClickTracker[];
    } catch (e) {
      console.warn('Supabase error, using local:', e);
    }
  }
  return JSON.parse(localStorage.getItem('m_clicks') || '[]');
}


// --- STORAGE (IMAGE UPLOADS) ---
// Upload product images to bucket: 'products'
export async function uploadProductImage(file: File): Promise<string> {
  if (supabase) {
    try {
      const fileName = `${Date.now()}-${file.name}`;
      const { data, error } = await supabase.storage.from('products').upload(fileName, file);
      if (!error && data) {
        const { data: publicUrlData } = supabase.storage.from('products').getPublicUrl(fileName);
        return publicUrlData.publicUrl;
      }
      console.warn('Supabase Storage upload failed, using local URL:', error);
    } catch (e) {
      console.warn('Supabase connection error during upload:', e);
    }
  }

  // Local sandbox image mock - read as base64 so it persists on local state
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      resolve(reader.result as string);
    };
    reader.readAsDataURL(file);
  });
}

// --- AUTHENTICATION ---
export async function signIn(email: string, password: string): Promise<UserProfile> {
  if (supabase) {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      if (data && data.user) {
        // Query user meta or default
        const isEmailAdmin = email.toLowerCase().includes('admin') || email.toLowerCase() === 'aihelpagent2.0@gmail.com';
        const userProfile: UserProfile = {
          id: data.user.id,
          email: data.user.email || email,
          role: isEmailAdmin ? 'admin' : 'user',
          name: data.user.user_metadata?.name || email.split('@')[0],
        };
        localStorage.setItem('m_current_user', JSON.stringify(userProfile));
        return userProfile;
      }
    } catch (e: any) {
      console.warn('Supabase auth failed, trying local fallback:', e.message);
      throw e;
    }
  }

  // Local storage simulation
  const users = JSON.parse(localStorage.getItem('m_users') || '[]');
  const user = users.find((u: any) => u.email.toLowerCase() === email.toLowerCase());
  
  if (password.length < 5) {
    throw new Error('Password must be at least 5 characters long');
  }

  if (user) {
    localStorage.setItem('m_current_user', JSON.stringify(user));
    return user;
  } else {
    // Dynamically register as user
    const newUser: UserProfile = {
      id: 'usr-' + Math.random().toString(36).substr(2, 9),
      email: email,
      role: email.toLowerCase().includes('admin') ? 'admin' : 'user',
      name: email.split('@')[0],
    };
    users.push(newUser);
    localStorage.setItem('m_users', JSON.stringify(users));
    localStorage.setItem('m_current_user', JSON.stringify(newUser));
    return newUser;
  }
}

export async function signUp(email: string, password: string, name: string): Promise<UserProfile> {
  if (supabase) {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { name },
        },
      });
      if (error) throw error;
      if (data && data.user) {
        const isEmailAdmin = email.toLowerCase().includes('admin') || email.toLowerCase() === 'aihelpagent2.0@gmail.com';
        const userProfile: UserProfile = {
          id: data.user.id,
          email: data.user.email || email,
          role: isEmailAdmin ? 'admin' : 'user',
          name,
        };
        return userProfile;
      }
    } catch (e) {
      console.warn('Supabase sign up failed, trying local fallback:', e);
      throw e;
    }
  }

  // Local signup
  const users = JSON.parse(localStorage.getItem('m_users') || '[]');
  if (users.some((u: any) => u.email.toLowerCase() === email.toLowerCase())) {
    throw new Error('Email already registered');
  }

  const isEmailAdmin = email.toLowerCase().includes('admin') || email.toLowerCase() === 'aihelpagent2.0@gmail.com';
  const newUser: UserProfile = {
    id: 'usr-' + Math.random().toString(36).substr(2, 9),
    email,
    role: isEmailAdmin ? 'admin' : 'user',
    name,
  };
  users.push(newUser);
  localStorage.setItem('m_users', JSON.stringify(users));
  localStorage.setItem('m_current_user', JSON.stringify(newUser));
  return newUser;
}

export async function signOut(): Promise<void> {
  if (supabase) {
    try {
      await supabase.auth.signOut();
    } catch (e) {
      console.warn('Supabase signOut error:', e);
    }
  }
  localStorage.removeItem('m_current_user');
}

export function getCurrentUserSync(): UserProfile | null {
  const cached = localStorage.getItem('m_current_user');
  if (cached) {
    try {
      return JSON.parse(cached);
    } catch {
      return null;
    }
  }
  return null;
}

