import type { Product } from '../types/product';
import type { CartItem } from '../types/cart';

import { create } from 'zustand';

export interface ShopState {
  products: Product[];
  cart: CartItem[];
  loading: boolean;
  error: string | null;
  fetchProducts: () => Promise<void>;
  addToCart: (productId: number) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
}

export const useShopStore = create<ShopState>()((set) => ({
  products: [],
  cart: [],
  loading: false,
  error: null,

  addToCart: (productId) => {
    set((state) => {
      const existingItem = state.cart.find((item) => item.productId === productId);

      if (existingItem) {
        return {
          cart: state.cart.map((item) =>
            item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item,
          ),
        };
      }

      return {
        cart: [...state.cart, { productId, quantity: 1 }],
      };
    });
  },

  removeFromCart: (productId) => {
    set((state) => ({
      cart: state.cart.filter((item) => item.productId !== productId),
    }));
  },

  updateQuantity: (productId, quantity) => {
    set((state) => {
      if (quantity === 0) {
        return {
          cart: state.cart.filter((item) => item.productId !== productId),
        };
      }

      return {
        cart: state.cart.map((item) =>
          item.productId === productId ? { ...item, quantity } : item,
        ),
      };
    });
  },
  fetchProducts: async () => {
    set({ loading: true, error: null });

    try {
      const response = await fetch('https://fakestoreapi.com/products');

      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }

      const products: Product[] = await response.json();

      set({ products, loading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Something went wrong',
        loading: false,
      });
    }
  },
}));
