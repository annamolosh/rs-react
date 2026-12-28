import { describe, it, expect, vi, afterEach } from 'vitest';
import { useShopStore } from './useShopStore';
import type { CartItem } from '../types/cart';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('useShopStore', () => {
  it('it should return empty array', () => {
    const cart = useShopStore.getState().cart;
    const expectedCart: CartItem[] = [];

    expect(cart).toEqual(expectedCart);
  });

  it('it should add new item in the cart', () => {
    useShopStore.setState({ cart: [] });
    useShopStore.getState().addToCart(1);
    expect(useShopStore.getState().cart).toEqual([{ productId: 1, quantity: 1 }]);
  });
  it('should increase quantity when the same product is added again', () => {
    useShopStore.setState({ cart: [] });
    useShopStore.getState().addToCart(1);
    useShopStore.getState().addToCart(1);
    expect(useShopStore.getState().cart).toEqual([{ productId: 1, quantity: 2 }]);
  });
  it('should remove item from cart ', () => {
    useShopStore.setState({ cart: [] });
    useShopStore.getState().addToCart(1);

    useShopStore.getState().removeFromCart(1);

    expect(useShopStore.getState().cart).toEqual([]);
  });
  it(' should update quanity in the cart ', () => {
    useShopStore.setState({ cart: [] });
    useShopStore.getState().addToCart(1);

    useShopStore.getState().updateQuantity(1, 3);

    expect(useShopStore.getState().cart).toEqual([{ productId: 1, quantity: 3 }]);
  });
  it(' should remove item when quantity becomes zero ', () => {
    useShopStore.setState({ cart: [] });
    useShopStore.getState().addToCart(1);

    useShopStore.getState().removeFromCart(1);

    expect(useShopStore.getState().cart).toEqual([]);
  });

  it('shoul to add two different items in the cart', () => {
    useShopStore.setState({ cart: [] });
    useShopStore.getState().addToCart(1);
    useShopStore.getState().addToCart(2);

    expect(useShopStore.getState().cart).toEqual([
      { productId: 1, quantity: 1 },
      { productId: 2, quantity: 1 },
    ]);
  });

  it('should fetch products', async () => {
    const mockProducts = [
      {
        id: 1,
        title: 'Test product',
        price: 10,
        description: 'Test description',
        category: 'electronics',
        image: 'test.jpg',
      },
    ];

    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: vi.fn().mockResolvedValue(mockProducts),
      }),
    );

    await useShopStore.getState().fetchProducts();

    expect(useShopStore.getState().products).toEqual(mockProducts);
    expect(useShopStore.getState().loading).toBe(false);
    expect(useShopStore.getState().error).toBe(null);
  });

  it('should handle fetch error', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
      }),
    );

    await useShopStore.getState().fetchProducts();

    expect(useShopStore.getState().error).toBe('Failed to fetch products');
    expect(useShopStore.getState().loading).toBe(false);
  });

  it('should handle network error', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('Network error')));

    await useShopStore.getState().fetchProducts();

    expect(useShopStore.getState().error).toBe('Network error');
    expect(useShopStore.getState().loading).toBe(false);
  });

  it('should handle unknown error', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue('Unknown problem'));

    await useShopStore.getState().fetchProducts();

    expect(useShopStore.getState().error).toBe('Something went wrong');
    expect(useShopStore.getState().loading).toBe(false);
  });
});
