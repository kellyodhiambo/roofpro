import { useCart } from '../../../context/CartContext';
import { COLORS } from '../../../mocks/products';

interface CartItemProps {
  id: string;
  name: string;
  type: string;
  gauge: number;
  length: string;
  price: number;
  unitLabel: 'sheet' | 'piece';
  quantity: number;
  color: string;
  image: string;
}

export default function CartItemRow({ id, name, type, gauge, length, price, unitLabel, quantity, color, image }: CartItemProps) {
  const { removeItem, updateQuantity } = useCart();

  return (
    <div className="flex gap-4 p-4 bg-white rounded-xl border border-gray-100 group">
      {/* Image */}
      <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
        {image ? <img src={image} alt={name} className="w-full h-full object-cover object-top" /> : <div className="w-full h-full flex items-center justify-center text-gray-500"><i className="ri-building-2-line text-2xl" /></div>}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-1">
          <div>
            <p className="text-xs text-red-600 font-bold uppercase">{type}</p>
            <h4 className="text-sm font-black text-gray-900 leading-tight truncate">{name}</h4>
            <p className="text-xs text-gray-500 mt-0.5">G{gauge} &bull; {length}</p>
          </div>
          <button
            onClick={() => removeItem(id)}
            className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors cursor-pointer flex-shrink-0"
          >
            <i className="ri-close-line text-sm" />
          </button>
        </div>

        {/* Color */}
        {color !== 'Standard' && <div className="flex items-center gap-1.5 mb-2">
          <div
            className="w-3.5 h-3.5 rounded-full ring-1 ring-gray-200 flex-shrink-0"
            style={{ backgroundColor: COLORS[color] || '#888' }}
          />
          <span className="text-xs text-gray-500">{color}</span>
        </div>}

        {/* Quantity + Price */}
        <div className="flex items-center justify-between">
          <div className="flex items-center bg-gray-100 rounded-full overflow-hidden">
            <button
              onClick={() => updateQuantity(id, quantity - 1)}
              className="w-7 h-7 flex items-center justify-center text-gray-600 hover:text-red-600 hover:bg-gray-200 transition-colors cursor-pointer"
            >
              <i className="ri-subtract-line text-xs" />
            </button>
            <span className="w-8 text-center text-xs font-bold text-gray-900">{quantity}</span>
            <button
              onClick={() => updateQuantity(id, quantity + 1)}
              className="w-7 h-7 flex items-center justify-center text-gray-600 hover:text-red-600 hover:bg-gray-200 transition-colors cursor-pointer"
            >
              <i className="ri-add-line text-xs" />
            </button>
          </div>
          <p className="text-right text-sm font-black text-gray-900">KSh {(price * quantity).toLocaleString()}<span className="ml-1 text-xs font-normal text-gray-500">({quantity} {unitLabel}{quantity !== 1 ? 's' : ''})</span></p>
        </div>
      </div>
    </div>
  );
}
