const testimonials = [
  {
    name: 'James Mwangi',
    role: 'Contractor, Thika',
    avatar: 'JM',
    review:
      'I\'ve been ordering mabati from them for 3 years now. The quality is unmatched and prices beat every hardware in Thika. Delivery was done within 24 hours!',
    rating: 5,
    project: 'Roofed 5 houses in Thika',
  },
  {
    name: 'Grace Wanjiku',
    role: 'Homeowner, Kikuyu',
    avatar: 'GW',
    review:
      'Built my dream home with tile profile mabati from this company. The color hasn\'t faded even after 2 years in the sun. Highly recommended!',
    rating: 5,
    project: '4-bedroom residential home',
  },
  {
    name: 'Peter Ochieng',
    role: 'Building Contractor, Kisumu',
    avatar: 'PO',
    review:
      'Fast delivery to Kisumu, good packaging. The gauge 28 box profile is perfect for commercial buildings. Will definitely order again.',
    rating: 5,
    project: 'Commercial building, Kisumu CBD',
  },
  {
    name: 'Mary Njeri',
    role: 'Self-build, Nakuru',
    avatar: 'MN',
    review:
      'The customer service team helped me calculate exactly how many sheets I needed. Saved money and no wastage. Professional advice via WhatsApp.',
    rating: 5,
    project: '3-bedroom house, Nakuru',
  },
  {
    name: 'Samuel Kibet',
    role: 'Contractor, Eldoret',
    avatar: 'SK',
    review:
      'Best prices in the market for gauge 30 box profile. Ordered 200 sheets and everything arrived in perfect condition. Zero complaints!',
    rating: 5,
    project: '10-unit apartment, Eldoret',
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block bg-red-100 text-red-700 text-xs font-bold px-4 py-1.5 rounded-full tracking-widest uppercase mb-4">
            Customer Reviews
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-gray-500 text-base max-w-lg mx-auto">
            Thousands of happy customers across Kenya trust us for their roofing needs.
          </p>
        </div>

        {/* Testimonial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Large Photo Card */}
          <div className="md:col-span-2 lg:col-span-1 lg:row-span-2 relative h-72 lg:h-full rounded-2xl overflow-hidden">
            <img
              src="https://readdy.ai/api/search-image?query=satisfied%20kenyan%20homeowner%20standing%20proudly%20in%20front%20of%20newly%20completed%20house%20with%20beautiful%20red%20corrugated%20iron%20mabati%20roofing%20sheets%20installed%2C%20blue%20sky%20background%2C%20happy%20smiling%20expression%2C%20construction%20completed%20kenya%20residential%20building&width=600&height=700&seq=testi1&orientation=portrait"
              alt="Happy customer with new mabati roof Kenya"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <div className="flex mb-2">
                {[...Array(5)].map((_, i) => (
                  <i key={i} className="ri-star-fill text-yellow-400 text-sm" />
                ))}
              </div>
              <p className="text-sm leading-relaxed mb-3">
                &ldquo;Absolutely love the outcome! The red tile profile mabati transformed our home completely. Worth every shilling!&rdquo;
              </p>
              <p className="font-bold text-sm">David Kamau</p>
              <p className="text-xs text-gray-300">Homeowner, Kiambu</p>
            </div>
          </div>

          {/* Text Cards */}
          {testimonials.slice(0, 4).map(t => (
            <div key={t.name} className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:shadow-md transition-all duration-300">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  {t.avatar}
                </div>
                <div>
                  <p className="font-bold text-sm text-gray-900">{t.name}</p>
                  <p className="text-xs text-gray-400">{t.role}</p>
                </div>
              </div>
              <div className="flex mb-3">
                {[...Array(t.rating)].map((_, i) => (
                  <i key={i} className="ri-star-fill text-yellow-400 text-xs" />
                ))}
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">&ldquo;{t.review}&rdquo;</p>
              <div className="mt-3 pt-3 border-t border-gray-200 flex items-center gap-1.5 text-xs text-gray-400">
                <i className="ri-building-line text-red-400" />
                {t.project}
              </div>
            </div>
          ))}
        </div>

        {/* Rating Summary */}
        <div className="mt-10 bg-gray-900 rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <div className="flex items-center gap-1 mb-2 justify-center sm:justify-start">
              {[...Array(5)].map((_, i) => (
                <i key={i} className="ri-star-fill text-yellow-400 text-xl" />
              ))}
            </div>
            <p className="text-white font-black text-4xl">4.9/5</p>
            <p className="text-gray-400 text-sm">Based on 2,500+ reviews</p>
          </div>
          <div className="flex flex-col gap-2 w-full sm:max-w-xs">
            {[
              { stars: 5, pct: 92 },
              { stars: 4, pct: 6 },
              { stars: 3, pct: 2 },
            ].map(r => (
              <div key={r.stars} className="flex items-center gap-3">
                <span className="text-xs text-gray-400 w-8">{r.stars}★</span>
                <div className="flex-1 bg-gray-700 rounded-full h-2">
                  <div className="bg-yellow-400 h-2 rounded-full" style={{ width: `${r.pct}%` }} />
                </div>
                <span className="text-xs text-gray-400 w-8 text-right">{r.pct}%</span>
              </div>
            ))}
          </div>
          <div className="text-center sm:text-right">
            <p className="text-white font-bold text-lg mb-1">Trusted by</p>
            <p className="text-red-400 font-black text-3xl">2,500+</p>
            <p className="text-gray-400 text-sm">Kenyan homeowners</p>
          </div>
        </div>
      </div>
    </section>
  );
}
