import { render, screen } from '@testing-library/react';
import { App } from './App';

import { useShopStore } from './store/useShopStore';

import userEvent from '@testing-library/user-event';

// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see docs/TASK.md, Feature 8).
describe('App', () => {
  useShopStore.setState({
    loading: false,
    error: 'Failed to fetch products',
    products: [],
    fetchProducts: vi.fn(),
  });

  it('renders the starting heading', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /mini-shop/iu })).toBeInTheDocument();
  });
  it('renders products from the store', () => {
    useShopStore.setState({
      products: [
        {
          id: 1,
          title: 'Test product',
          price: 10,
          description: 'Test description',
          category: 'electronics',
          image: 'test.jpg',
        },
      ],
    });

    render(<App />);

    expect(screen.getByRole('heading', { name: 'Test product' })).toBeInTheDocument();
    expect(screen.getByText('Price: $10')).toBeInTheDocument();
  });

  it('shows loading message while products are loading', () => {
    useShopStore.setState({
      loading: true,
      error: null,
      products: [],
    });

    render(<App />);

    expect(screen.getByText('Loading products...')).toBeInTheDocument();
  });

  it('shows error message when product loading fails', () => {
    useShopStore.setState({
      loading: false,
      error: 'Failed to fetch products',
      products: [],
    });

    render(<App />);

    expect(screen.getByText('Failed to fetch products')).toBeInTheDocument();
  });

  it('adds product to cart when button is clicked', async () => {
    useShopStore.setState({
      products: [
        {
          id: 1,
          title: 'Test product',
          price: 10,
          description: 'Test description',
          category: 'electronics',
          image: 'test.jpg',
        },
      ],
      cart: [],
      fetchProducts: vi.fn(),
    });

    render(<App />);
    const user = userEvent.setup();

    await user.click(screen.getByRole('button', { name: 'Add to cart' }));

    expect(useShopStore.getState().cart).toEqual([{ productId: 1, quantity: 1 }]);
  });
});
