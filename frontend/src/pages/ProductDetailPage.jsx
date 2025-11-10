import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

import ErrorState from '../components/ErrorState';
import LoadingSpinner from '../components/LoadingSpinner';
import { useCart } from '../context/CartContext';
import { fetchProductBySlug } from '../services/api';
import formatCurrency from '../utils/currency';

const ProductDetailPage = () => {
  const { slug } = useParams();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true);
      setError('');
      try {
        const data = await fetchProductBySlug(slug);
        setProduct(data);
      } catch (err) {
        setError('We could not find that product. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [slug]);

  useEffect(() => {
    if (product) {
      setQuantity((prev) => {
        const maxQuantity = product.stock && product.stock > 0 ? product.stock : 1;
        return Math.min(Math.max(prev, 1), maxQuantity);
      });
    }
  }, [product]);

  const handleAddToCart = () => {
    if (product) {
      addItem(product, quantity);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorState message={error} />;
  }

  if (!product) {
    return <p className="text-center text-slate-500">Product not found.</p>;
  }

  const isOutOfStock = (product.stock ?? 0) <= 0;
  const heroImage = product.images?.[0] ?? 'https://dummyimage.com/900x900/ede9fe/312e81&text=No+Image';
  const maxPurchasable = product.stock && product.stock > 0 ? product.stock : Number.POSITIVE_INFINITY;

  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
      <div className="overflow-hidden rounded-2xl bg-white shadow-lg">
        <img src={heroImage} alt={product.title} className="h-full w-full object-cover" />
      </div>
      <div className="space-y-6">
        <div>
          {product.brand ? (
            <p className="text-sm uppercase tracking-widest text-indigo-500">{product.brand}</p>
          ) : null}
          <h1 className="mt-2 text-3xl font-semibold text-slate-900">{product.title}</h1>
          <p className="mt-4 text-base text-slate-600">{product.description}</p>
        </div>
        <div className="flex items-center gap-4 text-sm text-slate-500">
          <span>Category: {product.category?.name || 'General'}</span>
          <span>Rating: {product.rating?.toFixed(1) ?? '—'} / 5</span>
          <span>{product.reviewsCount ?? 0} reviews</span>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-2xl font-semibold text-indigo-600">{formatCurrency(product.price, product.currency)}</p>
          <p className="mt-2 text-sm text-slate-500">In stock: {product.stock}</p>
          <div className="mt-4 flex items-center gap-3">
            <label className="text-sm font-medium text-slate-700" htmlFor="quantity">
              Quantity
            </label>
            <input
              id="quantity"
              type="number"
              min="1"
              max={Number.isFinite(maxPurchasable) ? maxPurchasable : undefined}
              value={quantity}
              onChange={(event) =>
                setQuantity(Math.min(maxPurchasable, Math.max(1, Number(event.target.value))))
              }
              className="w-24 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none disabled:cursor-not-allowed disabled:bg-slate-100"
              disabled={isOutOfStock}
            />
          </div>
          <button
            type="button"
            className="mt-6 w-full rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-slate-400 disabled:hover:bg-slate-400"
            onClick={handleAddToCart}
            disabled={isOutOfStock}
          >
            {isOutOfStock ? 'Out of stock' : 'Add to cart'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
