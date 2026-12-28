import { useShopStore } from './store/useShopStore';
import { useEffect } from 'react';
/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to build the
 * whole Mini-shop here — read docs/TASK.md, plan the approach with your assistant, and
 * build it in small, understood steps. Replace this component as you go, and
 * record each decision in CHANGELOG.md.
 */
export function App() {
  const products = useShopStore((state) => state.products);
  const loading = useShopStore((state) => state.loading);
  const error = useShopStore((state) => state.error);
  const fetchProducts = useShopStore((state) => state.fetchProducts);

  const addToCart = useShopStore((state) => state.addToCart);
  const cart = useShopStore((state) => state.cart);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);
  return (
    <main>
      <h1>Mini-shop — start here</h1>
      {loading && <p>Loading products...</p>}
      {error && <p>{error}</p>}

      {<p>Cart items: {cart.reduce((total, item) => total + item.quantity, 0)}</p>}

      <ul>
        {products.map((product) => (
          <li key={product.id}>
            <img src={product.image} alt={product.title} width="120" />
            <h2>{product.title}</h2>
            <p>Price: ${product.price}</p>
            <button onClick={() => addToCart(product.id)}>Add to cart</button>
          </li>
        ))}
      </ul>

      <p>
        Open <code>docs/TASK.md</code> for the requirements, then work through them with your AI
        assistant as a coach (see <code>AGENTS.md</code>). Log every decision in{' '}
        <code>CHANGELOG.md</code>.
      </p>
    </main>
  );
}
