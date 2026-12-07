import { useState } from 'react';
import type { FormEvent } from 'react';
import { availableCounties } from '../../../mocks/counties';
import type { CartItem } from '../../../context/CartContext';

const WHATSAPP_NUMBER = '254713720383';
const DELIVERY_FEE_NAIROBI = 500;
const DELIVERY_FEE_UPCOUNTRY = 2000;

interface CheckoutFormProps {
  items: CartItem[];
  totalPrice: number;
  totalItems: number;
  onSuccess: (orderNumber: string) => void;
}

export default function CheckoutForm({ items, totalPrice, totalItems, onSuccess }: CheckoutFormProps) {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    location: '',
    county: '',
    subCounty: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const selectedCounty = availableCounties.find(c => c.name === form.county);
  const deliveryFee = form.county === 'Nairobi' ? DELIVERY_FEE_NAIROBI : DELIVERY_FEE_UPCOUNTRY;
  const grandTotal = totalPrice + (form.county ? deliveryFee : 0);

  const handleChange = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value, ...(field === 'county' ? { subCounty: '' } : {}) }));
    setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.fullName.trim()) e.fullName = 'Full name is required';
    if (!form.phone.trim()) e.phone = 'Phone number is required';
    else if (!/^(\+?254|0)7\d{8}$/.test(form.phone.replace(/\s/g, ''))) e.phone = 'Enter a valid Kenyan number';
    if (!form.location.trim()) e.location = 'Please provide your exact location';
    if (!form.county) e.county = 'Please select a county';
    if (!form.subCounty) e.subCounty = 'Please select a sub-county';
    return e;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    // Generate unique order number
    const orderNumber = 'MBT-' + Math.random().toString(36).substring(2, 8).toUpperCase();

    // Build WhatsApp message
    const orderLines = items
      .map(
        item =>
          `▪️ ${item.name} (G${item.gauge}, ${item.length})${item.color !== 'Standard' ? ` — ${item.color}` : ''} — x${item.quantity} ${item.unitLabel}${item.quantity !== 1 ? 's' : ''} = KSh ${(item.price * item.quantity).toLocaleString()}`
      )
      .join('%0A');

    const msg = [
      `🏠 *NEW MABATI ORDER — #${orderNumber}*`,
      '─────────────────────',
      `🔖 *Order No:* ${orderNumber}`,
      `👤 *Name:* ${form.fullName}`,
      `📞 *Phone:* ${form.phone}`,
      `📍 *Location:* ${form.location}`,
      `🗺️ *County:* ${form.county}`,
      `📌 *Sub-County:* ${form.subCounty}`,
      '─────────────────────',
      '🛒 *ORDER DETAILS:*',
      decodeURIComponent(orderLines),
      '─────────────────────',
      `📦 *Total Items:* ${totalItems}`,
      `💰 *Subtotal:* KSh ${totalPrice.toLocaleString()}`,
      `🚚 *Delivery Fee:* KSh ${deliveryFee.toLocaleString()}`,
      `💳 *GRAND TOTAL:* KSh ${grandTotal.toLocaleString()}`,
      '─────────────────────',
      'Please confirm this order. Thank you!',
    ]
      .join('%0A')
      .replace(/ /g, '%20')
      .replace(/\*/g, '*')
      .replace(/#/g, '%23');

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
    window.open(whatsappUrl, '_blank');
    onSuccess(orderNumber);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <h3 className="text-lg font-black text-gray-900">Delivery Information</h3>

      {/* Full Name */}
      <div>
        <label className="block text-xs font-bold text-gray-600 mb-1.5">
          Full Name *
        </label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 flex items-center justify-center">
            <i className="ri-user-3-line text-gray-400 text-sm" />
          </span>
          <input
            type="text"
            value={form.fullName}
            onChange={e => handleChange('fullName', e.target.value)}
            placeholder="e.g. James Mwangi"
            className={`w-full border rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent ${
              errors.fullName ? 'border-red-400 bg-red-50' : 'border-gray-200'
            }`}
          />
        </div>
        {errors.fullName && <p className="text-xs text-red-500 mt-1">{errors.fullName}</p>}
      </div>

      {/* Phone */}
      <div>
        <label className="block text-xs font-bold text-gray-600 mb-1.5">
          Phone Number *
        </label>
        <div className="relative">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5 border-r border-gray-200 pr-3">
            <span className="text-xs font-bold text-gray-600">🇰🇪 +254</span>
          </div>
          <input
            type="tel"
            value={form.phone}
            onChange={e => handleChange('phone', e.target.value)}
            placeholder="07XX XXX XXX"
            className={`w-full border rounded-xl pl-24 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent ${
              errors.phone ? 'border-red-400 bg-red-50' : 'border-gray-200'
            }`}
          />
        </div>
        {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
      </div>

      {/* County */}
      <div>
        <label className="block text-xs font-bold text-gray-600 mb-1.5">
          County *
        </label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 flex items-center justify-center pointer-events-none">
            <i className="ri-map-2-line text-gray-400 text-sm" />
          </span>
          <select
            value={form.county}
            onChange={e => handleChange('county', e.target.value)}
            className={`w-full border rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent appearance-none cursor-pointer ${
              errors.county ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-white'
            } ${!form.county ? 'text-gray-400' : 'text-gray-900'}`}
          >
            <option value="">-- Select County --</option>
            {availableCounties.map(c => (
              <option key={c.name} value={c.name}>{c.name}</option>
            ))}
          </select>
          <span className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
            <i className="ri-arrow-down-s-line text-gray-400" />
          </span>
        </div>
        {errors.county && <p className="text-xs text-red-500 mt-1">{errors.county}</p>}
        {form.county && (
          <p className="text-xs text-gray-400 mt-1">
            Delivery fee: <span className="text-gray-700 font-semibold">KSh {deliveryFee.toLocaleString()}</span>
          </p>
        )}
      </div>

      {/* Sub-County */}
      <div>
        <label className="block text-xs font-bold text-gray-600 mb-1.5">
          Sub-County *
        </label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 flex items-center justify-center pointer-events-none">
            <i className="ri-map-pin-line text-gray-400 text-sm" />
          </span>
          <select
            value={form.subCounty}
            onChange={e => handleChange('subCounty', e.target.value)}
            disabled={!form.county || !selectedCounty?.subCounties.length}
            className={`w-full border rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent appearance-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
              errors.subCounty ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-white'
            } ${!form.subCounty ? 'text-gray-400' : 'text-gray-900'}`}
          >
            <option value="">-- Select Sub-County --</option>
            {selectedCounty?.subCounties.map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <span className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
            <i className="ri-arrow-down-s-line text-gray-400" />
          </span>
        </div>
        {errors.subCounty && <p className="text-xs text-red-500 mt-1">{errors.subCounty}</p>}
      </div>

      {/* Location Description */}
      <div>
        <label className="block text-xs font-bold text-gray-600 mb-1.5">
          Exact Location Description *
        </label>
        <div className="relative">
          <span className="absolute left-4 top-4 w-4 h-4 flex items-center justify-center">
            <i className="ri-map-pin-2-line text-gray-400 text-sm" />
          </span>
          <textarea
            value={form.location}
            onChange={e => handleChange('location', e.target.value)}
            placeholder="e.g. Near St. Mary's School, Thika Road, behind Equity Bank..."
            rows={3}
            maxLength={500}
            className={`w-full border rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none ${
              errors.location ? 'border-red-400 bg-red-50' : 'border-gray-200'
            }`}
          />
        </div>
        {errors.location && <p className="text-xs text-red-500 mt-1">{errors.location}</p>}
      </div>

      {/* Order Total */}
      <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-gray-500">Subtotal ({totalItems} items)</span>
          <span className="font-semibold text-gray-900">KSh {totalPrice.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-sm mb-3">
          <span className="text-gray-500">Delivery Fee {form.county ? `(${form.county})` : ''}</span>
          <span className="font-semibold text-gray-900">{form.county ? `KSh ${deliveryFee.toLocaleString()}` : '—'}</span>
        </div>
        <div className="flex justify-between border-t border-gray-200 pt-3">
          <span className="font-bold text-gray-900">Grand Total</span>
          <span className="font-black text-xl text-red-600">KSh {grandTotal.toLocaleString()}</span>
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 text-white font-black py-4 rounded-full text-base transition-all duration-200 hover:scale-105 cursor-pointer whitespace-nowrap"
      >
        <i className="ri-whatsapp-line text-xl" />
        Place Order via WhatsApp
      </button>
      <p className="text-xs text-gray-400 text-center">
        Your order details will be pre-filled in WhatsApp. Send the message to confirm your order.
      </p>
    </form>
  );
}
