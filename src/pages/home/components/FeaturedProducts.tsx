import { useState } from 'react';
import { Link } from 'react-router-dom';
import { featuredProducts, COLORS, getProductSlug } from '../../../mocks/products';
import { useCart } from '../../../context/CartContext';

export default function FeaturedProducts() {
  const { addItem } = useCart();
  const [selectedColors, setSelectedColors] = useState<Record<string, string>>({});
  const [addedIds, setAddedIds] = useState<Set<string>>(new Set());

  const handleAddToCart = (productId: string) => {
    const product = featuredProducts.find(p => p.id === productId);
    if (!product) return;
    const color = selectedColors[productId] || product.colors[0] || 'Standard';
    addItem({
      productId: product.id,
      name: product.name,
      type: product.type,
      gauge: product.gauge,
      length: product.length,
      price: product.price,
      unitLabel: product.unitLabel,
      pricePerMeter: product.pricePerMeter,
      quantity: 1,
      color,
      image: product.image,
    });
    setAddedIds(prev => new Set(prev).add(productId));
    setTimeout(() => {
      setAddedIds(prev => {
        const next = new Set(prev);
        next.delete(productId);
        return next;
      });
    }, 2000);
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3 mb-8">
          <div>
            <span className="inline-block bg-red-100 text-red-700 text-xs font-bold px-3 py-1 rounded-full tracking-widest uppercase mb-2">
              Featured Products
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900">
              Top Mabati Picks
            </h2>
            <p className="text-gray-400 text-xs mt-1">Handpicked best sellers — quality guaranteed</p>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-red-600 font-semibold text-xs hover:gap-2.5 transition-all duration-200 whitespace-nowrap"
          >
            View All Products <i className="ri-arrow-right-line" />
          </Link>
        </div>

        {/* Product Grid — 2 cols on mobile, 4 on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4" data-product-shop>
          {featuredProducts.map(product => {
            const selectedColor = selectedColors[product.id] || product.colors[0];
            const isAdded = addedIds.has(product.id);

            return (
              <div
                key={product.id}
                className="bg-white rounded-xl overflow-hidden border border-gray-100 hover:-translate-y-1 hover:shadow-md transition-all duration-300 flex flex-col"
              >
                {/* Image */}
                <div className="relative w-full h-40 bg-gray-100 overflow-hidden">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={`${product.name} ${product.type} gauge ${product.gauge}`}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-gray-500">
                        <i className="ri-building-2-line text-3xl" />
                        <span className="text-xs font-semibold">{product.finish ?? product.type}</span>
                      </div>
                    )}
                  {product.badge && (
                    <span className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                      {product.badge}
                    </span>
                  )}
                  <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm text-xs font-bold text-gray-700 px-2 py-0.5 rounded-full">
                    G{product.gauge}
                  </div>
                </div>

                {/* Info */}
                <div className="p-3 flex flex-col flex-1 gap-2.5">
                  <div>
                    <p className="text-xs text-red-500 font-bold uppercase tracking-wider mb-0.5 leading-tight">{product.type}</p>
                    <h3 className="text-xs font-black text-gray-900 leading-snug">
                      <Link to={`/products/${getProductSlug(product)}`} className="hover:text-red-600">{product.name}</Link>
                    </h3>
                    <p className="text-xs text-gray-400 mt-0.5">G{product.gauge} · {product.length}</p>
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline gap-1">
                    <span className="text-base font-black text-gray-900">KSh {product.price.toLocaleString()}</span>
                    <span className="text-xs text-gray-400">/{product.unitLabel}</span>
                  </div>
                  {product.pricePerMeter && <p className="text-xs text-gray-500">KSh {product.pricePerMeter.toLocaleString()} per metre</p>}

                  {/* Color Selector */}
                  {product.colors.length > 0 && <div>
                    <p className="text-xs text-gray-400 mb-1">
                      <span className="text-gray-600 font-medium">{selectedColor}</span>
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {product.colors.map(color => (
                        <button
                          key={color}
                          title={color}
                          onClick={() => setSelectedColors(prev => ({ ...prev, [product.id]: color }))}
                          className={`w-4 h-4 rounded-full cursor-pointer transition-all duration-200 ${
                            selectedColor === color ? 'ring-2 ring-offset-1 ring-red-500 scale-110' : 'hover:scale-110 ring-1 ring-gray-200'
                          }`}
                          style={{ backgroundColor: COLORS[color] || '#888' }}
                        />
                      ))}
                    </div>
                  </div>}

                  {/* Add to Cart */}
                  <button
                    onClick={() => handleAddToCart(product.id)}
                    className={`mt-auto w-full flex items-center justify-center gap-1.5 py-2 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                      isAdded
                        ? 'bg-green-600 text-white'
                        : 'bg-red-600 hover:bg-red-700 text-white'
                    }`}
                  >
                    <i className={isAdded ? 'ri-check-line' : 'ri-shopping-cart-add-line'} />
                    {isAdded ? 'Added!' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-8">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-bold px-7 py-3.5 rounded-full text-xs transition-all duration-200 hover:scale-105 whitespace-nowrap"
          >
            Browse Full Catalogue
            <i className="ri-arrow-right-line" />
          </Link>
        </div>
      </div>
    </section>
  );
}
