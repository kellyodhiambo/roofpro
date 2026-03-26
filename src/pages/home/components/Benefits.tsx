const benefits = [
  {
    icon: 'ri-shield-check-line',
    title: 'Premium Durability',
    description:
      'Our mabati sheets are manufactured to the highest standards — rust-resistant, UV-protected, and built to withstand Kenya\'s harshest weather for decades.',
    color: 'text-red-600',
    bg: 'bg-red-50',
  },
  {
    icon: 'ri-truck-line',
    title: 'Fast Delivery',
    description:
      'We deliver mabati sheets to all 41 counties across Kenya. Order today and receive your roofing materials at your doorstep within 24–72 hours.',
    color: 'text-orange-600',
    bg: 'bg-orange-50',
  },
  {
    icon: 'ri-price-tag-3-line',
    title: 'Unbeatable Prices',
    description:
      'Get factory-direct pricing with no hidden charges. We offer competitive rates starting from KSh 480/sheet, beating any market price in Kenya.',
    color: 'text-green-700',
    bg: 'bg-green-50',
  },
  {
    icon: 'ri-palette-line',
    title: 'Wide Color Range',
    description:
      'Choose from 8+ stunning colors including Red, Blue, Green, Grey, Brown, Black, Zinc, and Brick Red. Match your dream home perfectly.',
    color: 'text-purple-600',
    bg: 'bg-purple-50',
  },
  {
    icon: 'ri-customer-service-2-line',
    title: 'Expert Guidance',
    description:
      'Our team helps you choose the right gauge, type, and quantity for your project. Free consultation via WhatsApp or phone, anytime.',
    color: 'text-blue-700',
    bg: 'bg-blue-50',
  },
  {
    icon: 'ri-verified-badge-line',
    title: 'Quality Guarantee',
    description:
      'Every sheet comes with a manufacturer\'s warranty — from 8 years on standard gauge to lifetime warranty on industrial-grade mabati.',
    color: 'text-red-700',
    bg: 'bg-red-50',
  },
];

export default function Benefits() {
  return (
    <section id="benefits" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block bg-red-100 text-red-700 text-xs font-bold px-4 py-1.5 rounded-full tracking-widest uppercase mb-4">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4">
            Built to Last, Priced to Fit
          </h2>
          <p className="text-gray-500 text-base max-w-xl mx-auto">
            Everything you need from a reliable mabati supplier — quality, affordability, and service you can count on.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {benefits.map(benefit => (
            <div
              key={benefit.title}
              className="group p-6 rounded-xl border border-gray-100 bg-white hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <div className={`w-11 h-11 ${benefit.bg} ${benefit.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <i className={`${benefit.icon} text-xl`} />
              </div>
              <h3 className="text-sm font-bold text-gray-900 mb-1.5">{benefit.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>

        {/* Stats Bar */}
        <div className="mt-10 bg-gray-900 rounded-2xl p-6 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          {[
            { value: '10,000+', label: 'Sheets Sold' },
            { value: '2,500+', label: 'Happy Customers' },
            { value: '41', label: 'Counties Covered' },
            { value: '10+', label: 'Years Experience' },
          ].map(stat => (
            <div key={stat.label}>
              <p className="text-2xl font-black text-red-500 mb-0.5">{stat.value}</p>
              <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
