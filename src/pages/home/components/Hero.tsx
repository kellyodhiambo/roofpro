import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative min-h-[75vh] sm:min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://readdy.ai/api/search-image?query=modern%20kenyan%20house%20roof%20installation%20workers%20installing%20red%20and%20green%20corrugated%20iron%20mabati%20sheets%20on%20rooftop%2C%20construction%20site%20in%20kenya%2C%20blue%20sky%20background%2C%20sunny%20day%2C%20professional%20construction%20photography%2C%20wide%20angle%20shot%20showing%20full%20roof%20area&width=1440&height=900&seq=hero1&orientation=landscape"
          alt="Quality mabati roofing installation Kenya"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-16 pt-24 pb-16">
        <div className="max-w-xl">

          {/* Eyebrow */}
          <div className="flex items-center gap-2 mb-5">
            <span className="w-8 h-px bg-red-500" />
            <span className="text-red-400 text-xs font-bold tracking-[0.2em] uppercase">
              Kenya&apos;s Trusted Mabati Supplier
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.1] mb-6">
            Quality Roofing,<br />
            <span className="text-red-500">Built to Last.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-8 max-w-md">
            Premium mabati sheets delivered countrywide — at prices that make sense. Durable, beautiful, fast.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3 mb-12">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold px-7 py-3.5 rounded-full text-sm transition-all duration-200 hover:scale-105 whitespace-nowrap"
            >
              <i className="ri-shopping-bag-3-line" />
              Shop Mabati
            </Link>
            <a
              href="https://wa.me/254713720383?text=Hello%2C%20I%20want%20to%20order%20mabati."
              target="_blank"
              rel="nofollow noreferrer"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold px-7 py-3.5 rounded-full text-sm backdrop-blur-sm transition-all duration-200 whitespace-nowrap"
            >
              <i className="ri-whatsapp-line text-green-400" />
              WhatsApp Us
            </a>
          </div>

          {/* Stats row */}
          <div className="flex flex-wrap gap-8">
            {[
              { value: '10+', label: 'Years Experience' },
              { value: '5,000+', label: 'Happy Customers' },
              { value: '47', label: 'Counties Served' },
            ].map(stat => (
              <div key={stat.label}>
                <p className="text-white font-black text-xl sm:text-2xl leading-none">{stat.value}</p>
                <p className="text-gray-400 text-xs mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Floating Price Card — desktop only */}
        <div className="absolute bottom-16 right-16 hidden lg:flex flex-col bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 text-white min-w-[220px] gap-1">
          <p className="text-xs text-gray-400 font-medium">Box profile starting from</p>
          <p className="text-4xl font-black text-white">KSh <span className="text-red-400">500</span></p>
          <p className="text-xs text-gray-400 mb-3">per metre · gauge 30 glossy</p>
          <div className="border-t border-white/10 pt-3 flex flex-col gap-2 text-xs text-gray-300">
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 flex items-center justify-center">
                <i className="ri-check-line text-green-400" />
              </span>
              Glossy and matt box profile
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 flex items-center justify-center">
                <i className="ri-check-line text-green-400" />
              </span>
              Gauge 26, 28 &amp; 30
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 flex items-center justify-center">
                <i className="ri-check-line text-green-400" />
              </span>
              Ridge and rolltop accessories
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/30 animate-bounce">
        <i className="ri-arrow-down-line text-lg" />
      </div>
    </section>
  );
}
