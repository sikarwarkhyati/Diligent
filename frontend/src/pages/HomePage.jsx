import { useCallback, useEffect, useState } from 'react';

import ErrorState from '../components/ErrorState';
import LoadingSpinner from '../components/LoadingSpinner';
import ProductCard from '../components/ProductCard';
import { fetchCategories, fetchProducts } from '../services/api';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  const loadProducts = useCallback(async (filters = {}) => {
    setLoading(true);
    setError('');
    try {
      const result = await fetchProducts(filters);
      setProducts(result);
    } catch (err) {
      setError('Unable to load products. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await fetchCategories();
        setCategories(data);
      } catch (err) {
        console.error('Failed to load categories', err);
      }
    };

    loadCategories();
  }, []);

  const handleFilterSubmit = (event) => {
    event.preventDefault();
    loadProducts({ search: search || undefined, category: category || undefined });
  };

  return (
    <div className="space-y-8">
      <section className="flex flex-col gap-6 rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-8 text-white">
        <div className="max-w-2xl space-y-4">
          <p className="text-sm uppercase tracking-widest text-white/70">Welcome to Diligent Commerce</p>
          <h1 className="text-3xl font-semibold leading-tight sm:text-4xl">
            Discover curated products with a seamless shopping experience
          </h1>
          <p className="text-base text-white/80">
            Browse through our handpicked selection of lifestyle, tech, and home essentials designed to elevate your day-to-day.
          </p>
        </div>
        <form onSubmit={handleFilterSubmit} className="grid gap-4 sm:grid-cols-[1.5fr_1fr_auto]">
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search for products"
            className="rounded-xl border border-white/40 bg-white/20 px-4 py-3 text-white placeholder:text-white/70 focus:border-white focus:outline-none"
          />
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="rounded-xl border border-white/40 bg-white/20 px-4 py-3 text-white focus:border-white focus:outline-none"
          >
            <option value="">All categories</option>
            {categories.map((cat) => (
              <option key={cat._id} value={cat.slug} className="text-slate-900">
                {cat.name}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="rounded-xl bg-white px-6 py-3 text-sm font-semibold uppercase tracking-wide text-indigo-600 transition hover:bg-indigo-100"
          >
            Explore
          </button>
        </form>
      </section>

      {loading ? (
        <LoadingSpinner />
      ) : error ? (
        <ErrorState message={error} onRetry={() => loadProducts({ search, category })} />
      ) : products.length === 0 ? (
        <p className="text-center text-slate-500">No products available at the moment. Please check back soon.</p>
      ) : (
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-slate-800">Featured Products</h2>
            <p className="text-sm text-slate-500">Showing {products.length} items</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default HomePage;
