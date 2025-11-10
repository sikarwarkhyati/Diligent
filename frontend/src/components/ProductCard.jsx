import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import formatCurrency from '../utils/currency';

const ProductCard = ({ product }) => {
  const { addItem } = useCart();
  const coverImage = product.images?.[0] ?? 'https://dummyimage.com/600x600/ede9fe/312e81&text=No+Image';

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <Link to={`/products/${product.slug}`} className="block aspect-square overflow-hidden bg-slate-100">
        <img src={coverImage} alt={product.title} className="h-full w-full object-cover" loading="lazy" />
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold text-slate-800">
          <Link to={`/products/${product.slug}`} className="hover:text-indigo-600">
            {product.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm text-slate-600">{product.shortDescription || product.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <p className="text-lg font-semibold text-indigo-600">{formatCurrency(product.price, product.currency)}</p>
          <button
            type="button"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2"
            onClick={() => addItem(product, 1)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
