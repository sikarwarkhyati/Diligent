import { Link } from 'react-router-dom';

import { useCart } from '../context/CartContext';
import formatCurrency from '../utils/currency';

const CartPage = () => {
  const { cartItems, updateQuantity, removeItem, clearCart } = useCart();

  const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  const currency = cartItems[0]?.currency ?? 'USD';

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
        <h2 className="text-2xl font-semibold text-slate-900">Your cart is empty</h2>
        <p className="mt-3 text-sm text-slate-500">Browse our collection and add your favorite products to the cart.</p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center justify-center rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-500"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-slate-900">Shopping Cart</h1>
          <button type="button" className="text-sm font-medium text-rose-600 hover:text-rose-500" onClick={clearCart}>
            Clear cart
          </button>
        </div>
        <div className="space-y-4">
          {cartItems.map((item) => {
            const coverImage = item.images?.[0] ?? 'https://dummyimage.com/200x200/ede9fe/312e81&text=No+Image';
            const maxAllowed = item.stock && item.stock > 0 ? item.stock : undefined;
            return (
              <article key={item._id} className="flex gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="h-28 w-28 flex-shrink-0 overflow-hidden rounded-lg bg-slate-100">
                  <img src={coverImage} alt={item.title} className="h-full w-full object-cover" />
                </div>
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <h2 className="text-lg font-semibold text-slate-800">{item.title}</h2>
                    {item.brand ? <p className="mt-1 text-sm text-slate-500">{item.brand}</p> : null}
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <label htmlFor={`quantity-${item._id}`} className="text-slate-600">
                        Quantity
                      </label>
                      <input
                        id={`quantity-${item._id}`}
                        type="number"
                        min="1"
                        max={maxAllowed}
                        value={item.quantity}
                        onChange={(event) => updateQuantity(item._id, Number(event.target.value))}
                        className="h-9 w-20 rounded-lg border border-slate-300 px-3 py-1 text-sm focus:border-indigo-500 focus:outline-none"
                      />
                    </div>
                    <p className="text-lg font-semibold text-indigo-600">
                      {formatCurrency(item.price * item.quantity, item.currency)}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  className="self-start text-sm font-medium text-rose-600 transition hover:text-rose-500"
                  onClick={() => removeItem(item._id)}
                >
                  Remove
                </button>
              </article>
            );
          })}
        </div>
      </section>
      <aside className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Order summary</h2>
        <div className="space-y-2 text-sm text-slate-600">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>{formatCurrency(subtotal, currency)}</span>
          </div>
          <div className="flex justify-between">
            <span>Shipping</span>
            <span className="text-emerald-500">Free</span>
          </div>
          <div className="flex justify-between font-semibold text-slate-900">
            <span>Total</span>
            <span>{formatCurrency(subtotal, currency)}</span>
          </div>
        </div>
        <button
          type="button"
          className="w-full rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2"
        >
          Proceed to checkout
        </button>
        <p className="text-xs text-slate-500">
          Secure checkout powered by industry-standard encryption. Taxes calculated at checkout.
        </p>
      </aside>
    </div>
  );
};

export default CartPage;
