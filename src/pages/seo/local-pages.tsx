import { Link, useParams } from 'react-router-dom';
import Footer from '../../components/feature/Footer';
import Navbar from '../../components/feature/Navbar';
import SEO from '../../components/SEO';
import { getProductSlug, products } from '../../mocks/products';
import { nyanzaCounties, nyanzaIntro } from '../../mocks/counties-seo';
import { seoGuides } from '../../mocks/seo-guides';
import NotFound from '../NotFound';

const brand = 'Roof Pro Superior Work';

function WhatsAppLink({ message, children }: { message: string; children: React.ReactNode }) {
  const href = `https://wa.me/254713720383?text=${encodeURIComponent(message)}`;
  return (
    <a href={href} target="_blank" rel="nofollow noreferrer" className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white font-semibold px-5 py-3 rounded-lg">
      <i className="ri-whatsapp-line" />{children}
    </a>
  );
}

function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-20 md:pb-0">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">{children}</main>
      <Footer />
    </div>
  );
}

export function NyanzaLanding() {
  return (
    <PageShell>
      <SEO
        title={`Mabati Delivery in Nyanza, Kenya | ${brand}`}
        description="Compare mabati prices and request delivery quotes for Kisumu, Siaya, Homa Bay, Migori, Kisii and Nyamira from Roof Pro Superior Work."
      />
      <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-6"><Link to="/" className="hover:text-red-600">Home</Link><span className="mx-2">/</span><span>Nyanza</span></nav>
      <header className="bg-gray-900 text-white rounded-xl p-7 sm:p-10 mb-10">
        <p className="text-red-300 text-sm font-bold uppercase mb-2">{brand}</p>
        <h1 className="text-3xl sm:text-4xl font-black mb-4">Mabati delivery across Nyanza</h1>
        <p className="text-gray-200 leading-relaxed max-w-3xl">{nyanzaIntro}</p>
        <div className="mt-6"><Link to="/products" className="inline-flex bg-red-600 hover:bg-red-700 text-white font-bold px-5 py-3 rounded-lg">View current products and prices</Link></div>
      </header>
      <section aria-labelledby="nyanza-counties">
        <h2 id="nyanza-counties" className="text-2xl font-black text-gray-900 mb-5">Choose your county</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {nyanzaCounties.map(county => (
            <Link key={county.slug} to={`/mabati-delivery/${county.slug}`} className="bg-white border border-gray-200 rounded-lg p-5 hover:border-red-400">
              <h3 className="text-lg font-bold text-gray-900">Mabati in {county.name}</h3>
              <p className="mt-2 text-sm text-gray-600">{county.summary}</p>
              <span className="inline-block mt-4 text-sm font-semibold text-red-700">See county products and prices</span>
            </Link>
          ))}
        </div>
      </section>
      <section className="mt-12" aria-labelledby="nyanza-guides">
        <h2 id="nyanza-guides" className="text-2xl font-black text-gray-900 mb-5">Mabati buying guides</h2>
        <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
          {seoGuides.map(guide => <li key={guide.slug}><Link className="text-red-700 hover:underline" to={`/guides/${guide.slug}`}>{guide.title}</Link></li>)}
        </ul>
      </section>
    </PageShell>
  );
}

export function CountyLanding() {
  const { county: countySlug } = useParams();
  const county = nyanzaCounties.find(item => item.slug === countySlug);
  if (!county) return <NotFound />;

  const title = `Mabati Prices and Delivery in ${county.name} | ${brand}`;
  const description = county.summary;

  return (
    <PageShell>
      <SEO title={title} description={description} />
      <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-6"><Link to="/" className="hover:text-red-600">Home</Link><span className="mx-2">/</span><Link to="/mabati-delivery/nyanza" className="hover:text-red-600">Nyanza</Link><span className="mx-2">/</span><span>{county.name}</span></nav>
      <header className="bg-gray-900 text-white rounded-xl p-7 sm:p-10 mb-10">
        <p className="text-red-300 text-sm font-bold uppercase mb-2">{brand} · Nyanza</p>
        <h1 className="text-3xl sm:text-4xl font-black mb-4">Mabati and roofing sheets in {county.name}</h1>
        <p className="text-gray-200 leading-relaxed max-w-3xl">{county.intro}</p>
        <div className="mt-6"><WhatsAppLink message={`Hello ${brand}, I need a mabati delivery quote for ${county.name}. Please confirm availability, delivery fee and timing.`}>Request a delivery quote</WhatsAppLink></div>
      </header>
      <section aria-labelledby="county-products">
        <h2 id="county-products" className="text-2xl font-black text-gray-900 mb-5">Current products and prices</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map(product => (
            <Link key={product.id} to={`/mabati-delivery/${county.slug}/${getProductSlug(product)}`} className="bg-white border border-gray-200 rounded-lg p-5 hover:border-red-400">
              <p className="text-xs font-bold uppercase text-red-700">{product.type}{product.finish ? ` · ${product.finish}` : ''}</p>
              <h3 className="mt-1 text-lg font-bold text-gray-900">{product.name}, Gauge {product.gauge}</h3>
              <p className="mt-1 text-sm text-gray-600">{product.length} · KSh {product.price.toLocaleString()} per {product.unitLabel}</p>
              {product.pricePerMeter && <p className="mt-1 text-sm text-gray-600">KSh {product.pricePerMeter.toLocaleString()} per metre</p>}
              <span className="inline-block mt-4 text-sm font-semibold text-red-700">Details and ordering</span>
            </Link>
          ))}
        </div>
      </section>
      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3">Delivery to {county.name}</h2>
          <p className="text-gray-700 leading-relaxed">Provide your exact delivery destination and order list. {brand} will confirm product availability, delivery cost and estimated timing for your location before you complete the order.</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3">How sheet prices are calculated</h2>
          <p className="text-gray-700 leading-relaxed">Roofing sheets are priced by the metre. The 2 m and 3 m totals shown above equal the metre rate multiplied by sheet length. Ridges and rolltops are priced per piece; delivery is quoted separately.</p>
        </div>
      </section>
      <section className="mt-12">
        <h2 className="text-2xl font-black text-gray-900 mb-5">More Nyanza counties</h2>
        <div className="flex flex-wrap gap-3">{nyanzaCounties.filter(item => item.slug !== county.slug).map(item => <Link key={item.slug} className="text-red-700 hover:underline" to={`/mabati-delivery/${item.slug}`}>{item.name}</Link>)}</div>
      </section>
    </PageShell>
  );
}

export function CountyProductLanding() {
  const { county: countySlug, product: productSlug } = useParams();
  const county = nyanzaCounties.find(item => item.slug === countySlug);
  const product = products.find(item => getProductSlug(item) === productSlug);
  if (!county || !product) return <NotFound />;

  const title = `${product.name} Gauge ${product.gauge} in ${county.name} | ${brand}`;
  const description = `Order ${product.name.toLowerCase()} gauge ${product.gauge}, ${product.length}, for ${county.name}. Listed at KSh ${product.price.toLocaleString()} per ${product.unitLabel}${product.pricePerMeter ? ` (KSh ${product.pricePerMeter.toLocaleString()} per metre)` : ''}. Confirm delivery details with ${brand}.`;
  const message = `Hello ${brand}, I would like to order ${product.name}, Gauge ${product.gauge}, ${product.length}, for ${county.name}. Please confirm availability, delivery fee and timing.`;
  const productData = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${product.name} Gauge ${product.gauge} ${product.length}`,
    description: product.description,
    ...(product.image ? { image: product.image } : {}),
    sku: product.id,
    brand: { '@type': 'Brand', name: brand },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'KES',
      price: product.price,
      availability: product.inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      url: `https://www.roofpro.co.ke/mabati-delivery/${county.slug}/${getProductSlug(product)}`,
    },
  };

  return (
    <PageShell>
      <SEO title={title} description={description} />
      <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-6"><Link to="/" className="hover:text-red-600">Home</Link><span className="mx-2">/</span><Link to="/mabati-delivery/nyanza" className="hover:text-red-600">Nyanza</Link><span className="mx-2">/</span><Link to={`/mabati-delivery/${county.slug}`} className="hover:text-red-600">{county.name}</Link><span className="mx-2">/</span><span>{product.type}</span></nav>
      <article className="bg-white border border-gray-200 rounded-xl p-6 sm:p-10">
        <p className="text-sm font-bold uppercase text-red-700 mb-2">{brand} · {county.name}</p>
        <h1 className="text-3xl sm:text-4xl font-black text-gray-900">{product.name}, Gauge {product.gauge}</h1>
        <p className="mt-3 text-lg text-gray-700">{product.length} · KSh {product.price.toLocaleString()} per {product.unitLabel}{product.pricePerMeter ? ` · KSh ${product.pricePerMeter.toLocaleString()} per metre` : ''}</p>
        <p className="mt-6 text-gray-700 leading-relaxed">{product.description} This product is listed for customers arranging a roofing purchase in {county.name}. Confirm stock, the exact delivery destination, delivery fee and timing with the team before ordering.</p>
        <dl className="mt-8 border-y border-gray-200 divide-y divide-gray-200">
          <div className="flex justify-between gap-4 py-3"><dt className="text-gray-500">Profile</dt><dd className="font-semibold text-gray-900">{product.type}</dd></div>
          <div className="flex justify-between gap-4 py-3"><dt className="text-gray-500">Gauge</dt><dd className="font-semibold text-gray-900">{product.gauge}</dd></div>
          {product.finish && <div className="flex justify-between gap-4 py-3"><dt className="text-gray-500">Finish</dt><dd className="font-semibold text-gray-900">{product.finish}</dd></div>}
          <div className="flex justify-between gap-4 py-3"><dt className="text-gray-500">Unit price</dt><dd className="font-semibold text-gray-900">KSh {product.price.toLocaleString()} per {product.unitLabel}</dd></div>
        </dl>
        <div className="mt-8 flex flex-wrap gap-3"><WhatsAppLink message={message}>Ask about delivery to {county.name}</WhatsAppLink><Link to={`/products/${getProductSlug(product)}`} className="inline-flex items-center border border-gray-300 hover:bg-gray-50 text-gray-800 font-semibold px-5 py-3 rounded-lg">View product details</Link></div>
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productData) }} />
    </PageShell>
  );
}

export function SEOGuidePage() {
  const { slug } = useParams();
  const guide = seoGuides.find(item => item.slug === slug);
  if (!guide) return <NotFound />;

  return (
    <PageShell>
      <SEO title={`${guide.title} | ${brand}`} description={guide.description} />
      <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-6"><Link to="/" className="hover:text-red-600">Home</Link><span className="mx-2">/</span><Link to="/mabati-delivery/nyanza" className="hover:text-red-600">Nyanza roofing resources</Link><span className="mx-2">/</span><span>Guide</span></nav>
      <article className="bg-white border border-gray-200 rounded-xl p-6 sm:p-10">
        <p className="text-sm font-bold uppercase text-red-700 mb-2">{brand} · Mabati guide</p>
        <h1 className="text-3xl sm:text-4xl font-black text-gray-900">{guide.title}</h1>
        <p className="mt-4 text-lg text-gray-600 leading-relaxed">{guide.description}</p>
        <div className="mt-8 space-y-8">{guide.sections.map(section => <section key={section.heading}><h2 className="text-xl font-bold text-gray-900 mb-2">{section.heading}</h2><p className="text-gray-700 leading-relaxed">{section.body}</p></section>)}</div>
        <div className="mt-10 border-t border-gray-200 pt-6"><h2 className="text-lg font-bold text-gray-900 mb-3">Explore current products</h2><Link to="/products" className="text-red-700 hover:underline">Compare Roof Pro Superior Work products and prices</Link><span className="mx-3 text-gray-400">|</span><Link to="/mabati-delivery/nyanza" className="text-red-700 hover:underline">Nyanza county delivery information</Link></div>
      </article>
    </PageShell>
  );
}
