import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { totalItems } = useCart();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  const bottomTabs = [
    { label: 'Home', path: '/', icon: 'ri-home-5-line', activeIcon: 'ri-home-5-fill' },
    { label: 'Products', path: '/products', icon: 'ri-store-2-line', activeIcon: 'ri-store-2-fill' },
    { label: 'Cart', path: '/cart', icon: 'ri-shopping-cart-2-line', activeIcon: 'ri-shopping-cart-2-fill' },
  ];

  return (
    <>
      {/* ── TOP NAV ── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white border-b border-gray-100' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-18">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 flex-shrink-0">
              <img
                src="https://public.readdy.ai/ai/img_res/98cf184d-bd8d-440e-af06-7e4cacb5f751.png"
                alt="Roof Pro Superior Work logo"
                className="h-10 w-auto object-contain"
              />
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-8">
              {bottomTabs.map(tab => (
                <Link
                  key={tab.path}
                  to={tab.path}
                  className={`text-sm font-medium transition-colors duration-200 whitespace-nowrap ${
                    isActive(tab.path)
                      ? 'text-red-600 border-b-2 border-red-600 pb-0.5'
                      : scrolled
                      ? 'text-gray-700 hover:text-red-600'
                      : 'text-gray-800 hover:text-red-600'
                  }`}
                >
                  {tab.label}
                </Link>
              ))}
            </div>

            {/* Desktop Right */}
            <div className="hidden md:flex items-center gap-3">
              <Link
                to="/cart"
                className="relative flex items-center justify-center w-10 h-10 cursor-pointer"
              >
                <i className={`ri-shopping-cart-2-line text-xl ${scrolled ? 'text-gray-800' : 'text-gray-800'}`} />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {totalItems > 99 ? '99+' : totalItems}
                  </span>
                )}
              </Link>
              <Link
                to="/products"
                className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors duration-200 whitespace-nowrap"
              >
                Order Now
              </Link>
            </div>

            {/* Mobile top — cart icon only */}
            <div className="md:hidden flex items-center gap-2">
              <Link
                to="/cart"
                className="relative flex items-center justify-center w-10 h-10 cursor-pointer"
              >
                <i className={`ri-shopping-cart-2-line text-2xl ${scrolled ? 'text-gray-800' : 'text-white'}`} />
                {totalItems > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-red-600 text-white text-xs font-black w-5 h-5 rounded-full flex items-center justify-center leading-none">
                    {totalItems > 99 ? '99+' : totalItems}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* ── BOTTOM TAB BAR (mobile only) ── */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50">
        {/* Glassmorphism background */}
        <div className="relative bg-white/95 backdrop-blur-xl border-t border-gray-100">
          {/* Tabs */}
          <div className="flex items-stretch">
            {bottomTabs.map((tab) => {
              const active = isActive(tab.path);
              return (
                <Link
                  key={tab.path}
                  to={tab.path}
                  className="relative flex-1 flex flex-col items-center justify-center py-2.5 gap-1 cursor-pointer transition-all duration-200"
                >
                  {/* Active pill indicator */}
                  {active && (
                    <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-red-600 rounded-full" />
                  )}

                  {/* Icon wrapper */}
                  <span
                    className={`relative w-7 h-7 flex items-center justify-center rounded-xl transition-all duration-200 ${
                      active ? 'bg-red-600' : ''
                    }`}
                  >
                    <i
                      className={`text-lg leading-none transition-all duration-200 ${
                        active ? `${tab.activeIcon} text-white` : `${tab.icon} text-gray-400`
                      }`}
                    />
                    {/* Cart badge */}
                    {tab.path === '/cart' && totalItems > 0 && (
                      <span className="absolute -top-1.5 -right-1.5 bg-red-600 text-white text-xs font-black w-4 h-4 rounded-full flex items-center justify-center leading-none ring-2 ring-white">
                        {totalItems > 9 ? '9+' : totalItems}
                      </span>
                    )}
                  </span>

                  {/* Label */}
                  <span
                    className={`text-xs font-semibold transition-all duration-200 ${
                      active ? 'text-red-600' : 'text-gray-400'
                    }`}
                  >
                    {tab.label}
                  </span>
                </Link>
              );
            })}

            {/* WhatsApp Tab */}
            <a
              href="https://wa.me/254713720383?text=Hello%2C%20I%20want%20to%20order%20mabati."
              target="_blank"
              rel="nofollow noreferrer"
              className="flex-1 flex flex-col items-center justify-center py-2.5 gap-1 cursor-pointer"
            >
              <span className="w-7 h-7 flex items-center justify-center rounded-xl bg-green-600">
                <i className="ri-whatsapp-line text-lg text-white leading-none" />
              </span>
              <span className="text-xs font-semibold text-green-600">WhatsApp</span>
            </a>
          </div>

          {/* iOS safe area */}
          <div className="h-safe-bottom" style={{ height: 'env(safe-area-inset-bottom)' }} />
        </div>
      </div>
    </>
  );
}
