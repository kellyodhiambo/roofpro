import { useState } from 'react';

const stages = [
  { label: 'Order Placed', icon: 'ri-file-list-3-line', desc: 'Your order has been received and confirmed.' },
  { label: 'Processing', icon: 'ri-settings-3-line', desc: 'We are preparing your mabati sheets for dispatch.' },
  { label: 'Out for Delivery', icon: 'ri-truck-line', desc: 'Your order is on its way to your location.' },
  { label: 'Delivered', icon: 'ri-checkbox-circle-line', desc: 'Order delivered successfully.' },
];

export default function TrackOrder() {
  const [orderId, setOrderId] = useState('');
  const [activeStage, setActiveStage] = useState<number | null>(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId.trim()) return;
    setActiveStage(2);
    setSearched(true);
  };

  const reset = () => {
    setSearched(false);
    setActiveStage(null);
    setOrderId('');
  };

  return (
    <section id="track-order" className="py-20 bg-gray-900">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-block bg-red-600/20 border border-red-500/30 text-red-400 text-xs font-bold px-4 py-1.5 rounded-full tracking-widest uppercase mb-4">
            Order Tracking
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            Track Your Order
          </h2>
          <p className="text-gray-400 text-base">
            Enter your order ID to check the status of your mabati delivery.
          </p>
        </div>

        {/* Search */}
        <form onSubmit={handleSearch} className="flex gap-3 mb-10">
          <div className="flex-1 relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center">
              <i className="ri-search-line text-gray-400" />
            </span>
            <input
              type="text"
              value={orderId}
              onChange={e => setOrderId(e.target.value)}
              placeholder="Enter Order ID (e.g. ORD-2024-001)"
              className="w-full bg-gray-800 border border-gray-700 text-white placeholder-gray-500 rounded-xl pl-11 pr-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
          </div>
          <button
            type="submit"
            className="bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-3.5 rounded-xl text-sm transition-colors duration-200 cursor-pointer whitespace-nowrap"
          >
            Track
          </button>
        </form>

        {/* Result */}
        {searched && activeStage !== null && (
          <div className="bg-gray-800 rounded-2xl p-8 border border-gray-700">
            {/* Order Info */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-xs text-gray-400 mb-0.5">Order ID</p>
                <p className="text-white font-bold">{orderId}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-400 mb-0.5">Est. Delivery</p>
                <p className="text-white font-bold">Tomorrow, 2–5 PM</p>
              </div>
              <span className="bg-orange-600/20 text-orange-400 text-xs font-bold px-3 py-1.5 rounded-full">
                In Transit
              </span>
            </div>

            {/* Timeline */}
            <div className="relative">
              {stages.map((stage, idx) => {
                const isCompleted = idx < activeStage;
                const isCurrent = idx === activeStage;
                const isPending = idx > activeStage;

                return (
                  <div key={stage.label} className="flex gap-4 pb-8 last:pb-0">
                    {/* Icon + Line */}
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 z-10 transition-all ${
                          isCompleted
                            ? 'bg-green-600 text-white'
                            : isCurrent
                            ? 'bg-red-600 text-white ring-4 ring-red-600/30'
                            : 'bg-gray-700 text-gray-500'
                        }`}
                      >
                        <i className={`${isCompleted ? 'ri-check-line' : stage.icon} text-base`} />
                      </div>
                      {idx < stages.length - 1 && (
                        <div
                          className={`w-0.5 flex-1 mt-2 ${isCompleted ? 'bg-green-600' : 'bg-gray-700'}`}
                        />
                      )}
                    </div>
                    {/* Content */}
                    <div className={`pt-1.5 pb-4 ${isPending ? 'opacity-40' : ''}`}>
                      <p className={`text-sm font-bold mb-0.5 ${isCurrent ? 'text-red-400' : isCompleted ? 'text-white' : 'text-gray-400'}`}>
                        {stage.label}
                        {isCurrent && (
                          <span className="ml-2 bg-red-600/20 text-red-400 text-xs px-2 py-0.5 rounded-full font-medium">
                            Current
                          </span>
                        )}
                      </p>
                      <p className="text-xs text-gray-400 leading-relaxed">{stage.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={reset}
              className="mt-4 text-gray-400 hover:text-white text-xs transition-colors cursor-pointer whitespace-nowrap"
            >
              ← Track another order
            </button>
          </div>
        )}

        {/* Hint */}
        {!searched && (
          <p className="text-center text-xs text-gray-500">
            Your Order ID is included in your WhatsApp order confirmation message.
          </p>
        )}
      </div>
    </section>
  );
}
