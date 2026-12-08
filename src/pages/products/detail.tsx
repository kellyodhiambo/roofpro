import { Link, useParams } from 'react-router-dom';
import Navbar from '../../components/feature/Navbar';
import Footer from '../../components/feature/Footer';
import SEO from '../../components/SEO';
import ProductCard from './components/ProductCard';
import { getProductSlug, products } from '../../mocks/products';
import NotFound from '../NotFound';

export default function ProductDetail() {
  const { slug } = useParams();
  const product = products.find(item => getProductSlug(item) === slug);

  if (!product) return <NotFound />;

  const title = `${product.name}, Gauge ${product.gauge} ${product.length} | Roof Pro Superior Work`;
  const description = `${product.description} Price: KSh ${product.price.toLocaleString()} per ${product.unitLabel}${product.pricePerMeter ? ` (KSh ${product.pricePerMeter.toLocaleString()} per metre)` : ''}. Order online from Roof Pro Superior Work and arrange delivery across Kenya.`;
  const productData = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${product.name} Gauge ${product.gauge} ${product.length}`,
    description: product.description,
    ...(product.image ? { image: product.image } : {}),
    sku: product.id,
    brand: { '@type': 'Brand', name: 'Roof Pro Superior Work' },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'KES',
      price: product.price,
      availability: product.inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      url: `https://www.roofpro.co.ke/products/${getProductSlug(product)}`,
    },
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-20 md:pb-0">
      <SEO title={title} description={description} />
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-8">
          <Link to="/" className="hover:text-red-600">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/products" className="hover:text-red-600">Mabati</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">{product.type}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <section>
            <p className="text-sm font-bold uppercase text-red-600 mb-2">Roof Pro Superior Work product</p>
            <h1 className="text-3xl sm:text-4xl font-black text-gray-900 mb-3">
              {product.name} Gauge {product.gauge}
            </h1>
            <p className="text-gray-600 mb-6">
              {product.length} {product.unitLabel} · KSh {product.price.toLocaleString()} per {product.unitLabel}
              {product.pricePerMeter ? ` · KSh ${product.pricePerMeter.toLocaleString()} per metre` : ''}
            </p>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Product details</h2>
            <p className="text-gray-700 leading-relaxed mb-6">{product.description}</p>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Specifications</h2>
            <dl className="divide-y divide-gray-200 border-y border-gray-200">
              <div className="flex justify-between gap-4 py-3"><dt className="text-gray-500">Profile</dt><dd className="font-semibold text-gray-900">{product.type}</dd></div>
              <div className="flex justify-between gap-4 py-3"><dt className="text-gray-500">Gauge</dt><dd className="font-semibold text-gray-900">{product.gauge}</dd></div>
              <div className="flex justify-between gap-4 py-3"><dt className="text-gray-500">Sheet length</dt><dd className="font-semibold text-gray-900">{product.length}</dd></div>
              {product.finish && <div className="flex justify-between gap-4 py-3"><dt className="text-gray-500">Finish</dt><dd className="font-semibold text-gray-900">{product.finish}</dd></div>}
              <div className="flex justify-between gap-4 py-3"><dt className="text-gray-500">Price per unit</dt><dd className="font-semibold text-gray-900">KSh {product.price.toLocaleString()} per {product.unitLabel}</dd></div>
            </dl>
            <p className="text-gray-600 leading-relaxed mt-6">
              Nationwide delivery is available. Contact RoofPro to confirm delivery options and timing for your location before ordering.
            </p>
            <Link to="/products" className="inline-flex mt-6 text-red-700 font-semibold hover:underline">
              Browse all mabati products
            </Link>
          </section>

          <aside className="max-w-lg w-full mx-auto">
            <ProductCard product={product} />
          </aside>
        </div>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productData) }} />
    </div>
  );
}