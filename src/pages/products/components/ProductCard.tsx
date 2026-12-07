import { useState } from 'react';
import { COLORS } from '../../../mocks/products';
import type { Product } from '../../../mocks/products';
import { useCart } from '../../../context/CartContext';
import { Link } from 'react-router-dom';
import { getProductSlug } from '../../../mocks/products';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const [selectedColor, setSelectedColor] = useState(product.colors[0] ?? '');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem({
      productId: product.id,
      name: product.name,
      type: product.type,
      gauge: product.gauge,
      length: product.length,
      price: product.price,
      unitLabel: product.unitLabel,
      pricePerMeter: product.pricePerMeter,
      quantity,
      color: selectedColor || 'Standard',
      image: product.image,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2200);
  };

  const decrement = () => setQuantity(q => Math.max(1, q - 1));
  const increment = () => setQuantity(q => q + 1);

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 flex flex-col">
      {/* Image */}
      <div className="relative w-full h-52 bg-gray-100 overflow-hidden">
        {product.image ? (
          <img
            src={product.image}
            alt={`${product.name} gauge ${product.gauge} ${product.length}`}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-gray-500">
            <i className="ri-building-2-line text-4xl" />
            <span className="text-sm font-semibold">{product.finish ?? product.type}</span>
          </div>
        )}
        {product.badge && (
          <span className="absolute top-3 left-3 bg-red-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">
            {product.badge}
          </span>
        )}
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-xs font-bold text-gray-700 px-2.5 py-1 rounded-full">
          G{product.gauge}
        </div>
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-1 gap-3.5">
        {/* Name */}
        <div>
          <p className="text-xs text-red-600 font-bold uppercase tracking-wider mb-0.5">{product.type}</p>
          <h3 className="text-sm font-black text-gray-900">
            <Link to={`/products/${getProductSlug(product)}`} className="hover:text-red-600">
              {product.name}
            </Link>
          </h3>
          <p className="text-xs text-gray-500 mt-0.5">Gauge {product.gauge} &bull; {product.length}</p>
        </div>

        {/* Description */}
        <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">{product.description}</p>

        {/* Price */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs text-gray-400">
              {product.pricePerMeter ? `KSh ${product.pricePerMeter.toLocaleString()} per metre` : `Price per ${product.unitLabel}`}
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black text-gray-900">KSh {product.price.toLocaleString()}</span>
              <span className="text-xs text-gray-500">/{product.unitLabel}</span>
            </div>
          </div>
          <div className="text-right text-xs text-gray-400">
            <span className="text-gray-600 font-semibold">Total: </span>
            <span className="text-gray-900 font-black text-sm">KSh {(product.price * quantity).toLocaleString()}</span>
          </div>
        </div>

        {/* Color */}
        {product.colors.length > 0 && <div>
          <p className="text-xs text-gray-400 mb-2">
            Color: <span className="text-gray-800 font-semibold">{selectedColor}</span>
          </p>
          <div className="flex flex-wrap gap-2">
            {product.colors.map(color => (
              <button
                key={color}
                title={color}
                onClick={() => setSelectedColor(color)}
                className={`w-6 h-6 rounded-full cursor-pointer transition-all duration-200 ${
                  selectedColor === color
                    ? 'ring-2 ring-offset-2 ring-red-500 scale-110'
                    : 'hover:scale-110 ring-1 ring-gray-200'
                }`}
                style={{ backgroundColor: COLORS[color] || '#888' }}
              />
            ))}
          </div>
        </div>}

        {/* Quantity */}
        <div className="flex items-center gap-3">
          <p className="text-xs text-gray-400 font-medium">Qty:</p>
          <div className="flex items-center bg-gray-100 rounded-full overflow-hidden">
            <button
              onClick={decrement}
              className="w-8 h-8 flex items-center justify-center text-gray-600 hover:text-red-600 hover:bg-gray-200 transition-colors cursor-pointer"
            >
              <i className="ri-subtract-line text-sm" />
            </button>
            <span className="w-10 text-center text-sm font-bold text-gray-900">{quantity}</span>
            <button
              onClick={increment}
              className="w-8 h-8 flex items-center justify-center text-gray-600 hover:text-red-600 hover:bg-gray-200 transition-colors cursor-pointer"
            >
              <i className="ri-add-line text-sm" />
            </button>
          </div>
          <span className="text-xs text-gray-400">{product.unitLabel}s</span>
        </div>

        {/* Features */}
        <div className="flex flex-wrap gap-1.5">
          {product.features.map(f => (
            <span key={f} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{f}</span>
          ))}
        </div>

        {/* Add to Cart */}
        <button
          onClick={handleAdd}
          className={`mt-auto w-full flex items-center justify-center gap-2 py-3 rounded-full text-sm font-bold transition-all duration-200 cursor-pointer whitespace-nowrap ${
            added
              ? 'bg-green-600 text-white'
              : 'bg-red-600 hover:bg-red-700 text-white hover:scale-105'
          }`}
        >
          <i className={added ? 'ri-check-double-line' : 'ri-shopping-cart-add-line'} />
          {added ? `Added ${quantity} Sheet${quantity > 1 ? 's' : ''}!` : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}
