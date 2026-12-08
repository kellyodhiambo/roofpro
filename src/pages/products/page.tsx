import { useState, useMemo } from 'react';
import { products } from '../../mocks/products';
import Navbar from '../../components/feature/Navbar';
import Footer from '../../components/feature/Footer';
import ProductCard from './components/ProductCard';
import SEO from '../../components/SEO';

const types = ['All', 'Box Profile', 'Versatile', 'Ridge', 'Rolltop'];
const gauges = ['All', '28', '30'];
const lengths = ['All', '2m (6ft)', '3m (10ft)', 'Each'];

export default function Products() {
  const [activeType, setActiveType] = useState('All');
  const [activeGauge, setActiveGauge] = useState('All');
  const [activeLength, setActiveLength] = useState('All');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('default');

  const filtered = useMemo(() => {
    let list = [...products];
    if (activeType !== 'All') list = list.filter(p => p.type === activeType);
    if (activeGauge !== 'All') list = list.filter(p => p.gauge === Number(activeGauge));
    if (activeLength !== 'All') list = list.filter(p => p.length === activeLength);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        p =>
          p.name.toLowerCase().includes(q) ||
          p.type.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }
    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    return list;
  }, [activeType, activeGauge, activeLength, search, sortBy]);

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-20 md:pb-0">
      <SEO
        title="Mabati Prices and Roofing Sheets Online | Roof Pro Superior Work"
        description="Compare glossy and matt gauge 30 box profile, versatile gauge 28 and 30 mabati, ridge and rolltop prices. Roofing sheets are priced by length; accessories are priced per piece."
      />
      <Navbar />

      {/* Header */}
      <section className="pt-24 pb-10 bg-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://readdy.ai/api/search-image?query=rows%20of%20stacked%20colorful%20mabati%20roofing%20sheets%20in%20warehouse%20red%20blue%20green%20grey%20organized%20inventory%20kenya%20hardware%20store&width=1440&height=400&seq=prodheader1&orientation=landscape"
            alt="Products background"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-red-400 text-xs font-bold tracking-widest uppercase mb-2">Our Catalogue</p>
              <h1 className="text-3xl sm:text-4xl font-black text-white">Mabati Collection</h1>
              <p className="text-gray-400 text-sm mt-2">{filtered.length} product{filtered.length !== 1 ? 's' : ''} available</p>
            </div>
            {/* Search */}
            <div className="relative w-full sm:w-72">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 flex items-center justify-center">
                <i className="ri-search-line text-gray-400 text-sm" />
              </span>
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full bg-gray-800 border border-gray-700 text-white placeholder-gray-500 rounded-full pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <div className="bg-white border-b border-gray-100 sticky top-16 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap gap-4 items-center">
          {/* Type Filter */}
          <div className="flex flex-wrap gap-2">
            {types.map(t => (
              <button
                key={t}
                onClick={() => setActiveType(t)}
                className={`text-xs font-semibold px-4 py-2 rounded-full cursor-pointer transition-all duration-200 whitespace-nowrap ${
                  activeType === t
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Gauge Filter */}
          <div className="flex items-center gap-2 ml-auto">
            <span className="text-xs text-gray-400 font-medium">Gauge:</span>
            <div className="flex bg-gray-100 rounded-full p-1 gap-0.5">
              {gauges.map(g => (
                <button
                  key={g}
                  onClick={() => setActiveGauge(g)}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-full cursor-pointer transition-all duration-200 whitespace-nowrap ${
                    activeGauge === g ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* Length Filter */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400 font-medium">Length:</span>
            <div className="flex bg-gray-100 rounded-full p-1 gap-0.5">
              {lengths.map(l => (
                <button
                  key={l}
                  onClick={() => setActiveLength(l)}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-full cursor-pointer transition-all duration-200 whitespace-nowrap ${
                    activeLength === l ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            className="text-xs bg-gray-100 border-none rounded-full px-4 py-2 text-gray-600 font-semibold focus:outline-none focus:ring-2 focus:ring-red-500 cursor-pointer"
          >
            <option value="default">Sort: Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-search-line text-2xl text-gray-400" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-500 text-sm mb-4">Try adjusting your filters or search terms.</p>
            <button
              onClick={() => {
                setActiveType('All');
                setActiveGauge('All');
                setActiveLength('All');
                setSearch('');
              }}
              className="text-red-600 font-semibold text-sm hover:underline cursor-pointer whitespace-nowrap"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" data-product-shop>
            {filtered.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* WhatsApp CTA */}
        <div className="mt-14 bg-gray-900 rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-white font-black text-xl mb-1">Need Help Choosing?</h3>
            <p className="text-gray-400 text-sm">
              Our experts will help you select the right mabati for your budget and project size.
            </p>
          </div>
          <a
            href="https://wa.me/254713720383?text=Hello%2C%20I%20need%20help%20choosing%20the%20right%20mabati%20for%20my%20project."
            target="_blank"
            rel="nofollow noreferrer"
            className="flex-shrink-0 inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-4 rounded-full text-sm transition-all duration-200 hover:scale-105 whitespace-nowrap"
          >
            <i className="ri-whatsapp-line text-lg" />
            Get Free Advice on WhatsApp
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}
