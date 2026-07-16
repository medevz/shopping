/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, Category, Banner, WishlistItem, ClickTracker, UserProfile } from '../types';
import * as db from '../lib/supabase';

interface AppContextType {
  products: Product[];
  categories: Category[];
  banners: Banner[];
  wishlist: WishlistItem[];
  clicks: ClickTracker[];
  currentUser: UserProfile | null;
  theme: 'light' | 'dark';
  searchQuery: string;
  selectedCategory: string | null;
  loading: boolean;
  isSandbox: boolean;
  
  // Auth Actions
  loginUser: (email: string, password: string) => Promise<UserProfile>;
  registerUser: (email: string, password: string, name: string) => Promise<UserProfile>;
  logoutUser: () => Promise<void>;

  // Wishlist Actions
  toggleWishlist: (productId: string) => Promise<void>;
  isInWishlist: (productId: string) => boolean;

  // Product Actions
  addProduct: (product: Omit<Product, 'id'>) => Promise<void>;
  editProduct: (id: string, product: Partial<Product>) => Promise<void>;
  removeProduct: (id: string) => Promise<void>;

  // Category Actions
  addCategory: (category: Omit<Category, 'id'>) => Promise<void>;
  editCategory: (id: string, category: Partial<Category>) => Promise<void>;
  removeCategory: (id: string) => Promise<void>;

  // Banner Actions
  addBanner: (banner: Omit<Banner, 'id'>) => Promise<void>;
  editBanner: (id: string, banner: Partial<Banner>) => Promise<void>;
  removeBanner: (id: string) => Promise<void>;

  // Tracker Actions
  registerClick: (productId: string) => Promise<void>;

  // General Actions
  toggleTheme: () => void;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (catId: string | null) => void;
  refreshData: () => Promise<void>;
  updateProfile: (profile: Partial<UserProfile>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [banners, setBanners] = useState<Banner[]>([]);
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [clicks, setClicks] = useState<ClickTracker[]>([]);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Initialize theme from system preference or localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('m_theme') as 'light' | 'dark' | null;
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
    
    setTheme(initialTheme);
    if (initialTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    
    // Check local storage sync user
    const syncUser = db.getCurrentUserSync();
    if (syncUser) {
      setCurrentUser(syncUser);
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    localStorage.setItem('m_theme', nextTheme);
    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const loadAllData = async () => {
    try {
      const [p, c, b, clks] = await Promise.all([
        db.getProducts(),
        db.getCategories(),
        db.getBanners(),
        db.getClicks()
      ]);
      setProducts(p);
      setCategories(c);
      setBanners(b);
      setClicks(clks);

      // Load user-specific wishlist
      const syncUser = db.getCurrentUserSync();
      if (syncUser) {
        const wish = await db.getWishlist(syncUser.id);
        setWishlist(wish);
      } else {
        setWishlist([]);
      }
    } catch (e) {
      console.error('Failed to load application data:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAllData();
  }, [currentUser]);

  const refreshData = async () => {
    setLoading(true);
    await loadAllData();
  };

  // Auth Operations
  const loginUser = async (email: string, password: string) => {
    const profile = await db.signIn(email, password);
    setCurrentUser(profile);
    return profile;
  };

  const registerUser = async (email: string, password: string, name: string) => {
    const profile = await db.signUp(email, password, name);
    setCurrentUser(profile);
    return profile;
  };

  const logoutUser = async () => {
    await db.signOut();
    setCurrentUser(null);
    setWishlist([]);
  };

  // Wishlist Operations
  const toggleWishlist = async (productId: string) => {
    if (!currentUser) {
      throw new Error('Please login to modify your wishlist');
    }
    const isWish = wishlist.some((item) => item.product_id === productId);
    if (isWish) {
      await db.removeFromWishlist(currentUser.id, productId);
      setWishlist((prev) => prev.filter((item) => item.product_id !== productId));
    } else {
      const added = await db.addToWishlist(currentUser.id, productId);
      setWishlist((prev) => [...prev, added]);
    }
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some((item) => item.product_id === productId);
  };

  // Product Operations
  const addProduct = async (product: Omit<Product, 'id'>) => {
    await db.createProduct(product);
    await refreshData();
  };

  const editProduct = async (id: string, product: Partial<Product>) => {
    await db.updateProduct(id, product);
    await refreshData();
  };

  const removeProduct = async (id: string) => {
    await db.deleteProduct(id);
    await refreshData();
  };

  // Category Operations
  const addCategory = async (category: Omit<Category, 'id'>) => {
    await db.createCategory(category);
    await refreshData();
  };

  const editCategory = async (id: string, category: Partial<Category>) => {
    await db.updateCategory(id, category);
    await refreshData();
  };

  const removeCategory = async (id: string) => {
    await db.deleteCategory(id);
    await refreshData();
  };

  // Banner Operations
  const addBanner = async (banner: Omit<Banner, 'id'>) => {
    await db.createBanner(banner);
    await refreshData();
  };

  const editBanner = async (id: string, banner: Partial<Banner>) => {
    await db.updateBanner(id, banner);
    await refreshData();
  };

  const removeBanner = async (id: string) => {
    await db.deleteBanner(id);
    await refreshData();
  };

  // Click Tracker Operations
  const registerClick = async (productId: string) => {
    const userId = currentUser?.id;
    const clicked = await db.trackClick(productId, userId);
    setClicks((prev) => [clicked, ...prev]);
  };

  const updateProfile = (profileData: Partial<UserProfile>) => {
    if (currentUser) {
      const updated = { ...currentUser, ...profileData };
      setCurrentUser(updated);
      localStorage.setItem('m_current_user', JSON.stringify(updated));
    }
  };

  return (
    <AppContext.Provider
      value={{
        products,
        categories,
        banners,
        wishlist,
        clicks,
        currentUser,
        theme,
        searchQuery,
        selectedCategory,
        loading,
        isSandbox: db.isUsingMock,
        loginUser,
        registerUser,
        logoutUser,
        toggleWishlist,
        isInWishlist,
        addProduct,
        editProduct,
        removeProduct,
        addCategory,
        editCategory,
        removeCategory,
        addBanner,
        editBanner,
        removeBanner,
        registerClick,
        toggleTheme,
        setSearchQuery,
        setSelectedCategory,
        refreshData,
        updateProfile,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
