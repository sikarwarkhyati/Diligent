import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Layout = ({ children }) => {
  const { cartItems } = useCart();
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link to="/" className="text-2xl font-semibold tracking-tight text-indigo-600">
            Diligent Commerce
          </Link>
          <nav className="flex items-center gap-6 text-sm font-medium">
            <Link to="/" className="transition-colors hover:text-indigo-600">
              Home
            </Link>
            <Link to="/cart" className="relative flex items-center gap-2 transition-colors hover:text-indigo-600">
              <span>Cart</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-xs font-semibold text-white">
                {cartCount}
              </span>
            </Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Diligent Commerce. All rights reserved.
      </footer>
    </div>
  );
};

export default Layout;
