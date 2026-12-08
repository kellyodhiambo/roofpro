import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/feature/Navbar';
import Footer from '../../components/feature/Footer';
import CartItemRow from './components/CartItem';
import CheckoutForm from './components/CheckoutForm';
import { useCart } from '../../context/CartContext';
import SEO from '../../components/SEO';

export default function Cart() {
  const { items, totalPrice, totalItems, clearCart } = useCart();
  const [orderNumber, setOrderNumber] = useState<string | null>(null);

  const handleOrderSuccess = (num: string) => {
    clearCart();
    setOrderNumber(num);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const orderSuccess = !!orderNumber;

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-20 md:pb-0">
      <SEO title="Your Cart | Roof Pro Superior Work" description="Review your Roof Pro Superior Work products and order." noIndex />
      <Navbar />

      {/* Header */}
      <section className="pt-24 pb-8 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-red-400 text-xs font-bold tracking-widest uppercase mb-2">Shopping</p>
          <h1 className="text-3xl sm:text-4xl font-black text-white">Your Cart</h1>
          {items.length > 0 && !orderSuccess && (
            <p className="text-gray-400 text-sm mt-1">{totalItems} item{totalItems !== 1 ? 's' : ''} selected</p>
          )}
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Order Success */}
        {orderSuccess && (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
              <i className="ri-checkbox-circle-fill text-4xl text-green-600" />
            </div>
            <div className="inline-flex items-center gap-2 bg-gray-900 text-white text-sm font-bold px-5 py-2 rounded-full mb-4">
              <i className="ri-barcode-line text-gray-300" />
              Order #{orderNumber}
            </div>
            <h2 className="text-2xl font-black text-gray-900 mb-3">Order Sent via WhatsApp!</h2>
            <p className="text-gray-500 text-base mb-2 max-w-md mx-auto">
              Your order has been pre-filled in WhatsApp with your unique order number. Send the message to confirm.
            </p>
            <p className="text-sm text-gray-400 mb-8">
              We will contact you within <strong className="text-gray-700">30 minutes</strong> to confirm delivery details.
            </p>
            <p className="text-xs text-gray-400 mb-8">
              Keep your order number <strong className="text-gray-700">#{orderNumber}</strong> for tracking
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-4 rounded-full text-sm transition-all duration-200 whitespace-nowrap"
              >
                <i className="ri-shopping-bag-3-line" />
                Shop More Mabati
              </Link>
              <Link
                to="/"
                className="inline-flex items-center gap-2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold px-8 py-4 rounded-full text-sm transition-all duration-200 whitespace-nowrap"
              >
                <i className="ri-home-line" />
                Back to Home
              </Link>
            </div>
          </div>
        )}

        {/* Empty Cart */}
        {!orderSuccess && items.length === 0 && (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-5">
              <i className="ri-shopping-cart-2-line text-3xl text-gray-400" />
            </div>
            <h2 className="text-2xl font-black text-gray-900 mb-3">Your cart is empty</h2>
            <p className="text-gray-500 text-base mb-8">
              Browse our mabati collection and add sheets to your cart.
            </p>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-4 rounded-full text-sm transition-all duration-200 whitespace-nowrap"
            >
              <i className="ri-shopping-bag-3-line" />
              Browse Products
            </Link>
          </div>
        )}

        {/* Cart + Checkout */}
        {!orderSuccess && items.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Cart Items - Left */}
            <div className="lg:col-span-3 flex flex-col gap-4">
              {/* Cart Header */}
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-black text-gray-900">Cart Items ({items.length})</h2>
                <button
                  onClick={() => {
                    if (window.confirm('Clear all items from cart?')) clearCart();
                  }}
                  className="text-xs text-red-500 hover:text-red-700 font-semibold flex items-center gap-1 cursor-pointer whitespace-nowrap"
                >
                  <i className="ri-delete-bin-line" />
                  Clear All
                </button>
              </div>

              {/* Items */}
              {items.map(item => (
                <CartItemRow
                  key={item.id}
                  id={item.id}
                  name={item.name}
                  type={item.type}
                  gauge={item.gauge}
                  length={item.length}
                  price={item.price}
                  unitLabel={item.unitLabel}
                  quantity={item.quantity}
                  color={item.color}
                  image={item.image}
                />
              ))}

              {/* Summary Card */}
              <div className="bg-white rounded-xl border border-gray-100 p-5 mt-2">
                <h3 className="font-bold text-gray-900 mb-4 text-sm">Order Summary</h3>
                {items.map(item => (
                  <div key={item.id} className="flex justify-between items-center text-xs mb-2 text-gray-600">
                    <span className="flex items-center gap-1.5">
                      <div
                        className="w-2.5 h-2.5 rounded-full flex-shrink-0 ring-1 ring-gray-200"
                        style={{ backgroundColor: '#C41E3A' }}
                      />
                      <span className="truncate max-w-[200px]">{item.name}{item.color !== 'Standard' ? ` (${item.color})` : ''} x{item.quantity}</span>
                    </span>
                    <span className="font-semibold text-gray-900">KSh {(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
                <div className="border-t border-gray-100 pt-3 mt-3 flex justify-between items-center">
                  <span className="text-sm font-bold text-gray-900">Subtotal</span>
                  <span className="text-lg font-black text-gray-900">KSh {totalPrice.toLocaleString()}</span>
                </div>
              </div>

              <Link
                to="/products"
                className="inline-flex items-center gap-2 text-red-600 font-semibold text-sm hover:gap-3 transition-all duration-200 w-fit whitespace-nowrap"
              >
                <i className="ri-arrow-left-line" />
                Continue Shopping
              </Link>
            </div>

            {/* Checkout Form - Right */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl border border-gray-100 p-6 sticky top-24">
                <CheckoutForm
                  items={items}
                  totalPrice={totalPrice}
                  totalItems={totalItems}
                  onSuccess={handleOrderSuccess}
                />
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
