import Navbar from '../../components/feature/Navbar';
import Footer from '../../components/feature/Footer';
import Hero from './components/Hero';
import Benefits from './components/Benefits';
import FeaturedProducts from './components/FeaturedProducts';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import TrackOrder from './components/TrackOrder';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';

export default function Home() {
  return (
    <div className="min-h-screen font-sans pb-20 md:pb-0">
      <SEO
        title="Buy Mabati Online in Kenya | RoofPro Nationwide Delivery"
        description="Shop glossy and matt gauge 30 box profile, versatile gauge 28 and 30 mabati, ridges and rolltops. Compare per-metre rates and sheet prices, then arrange delivery in Kenya."
      />
      <Navbar />
      <main>
        <Hero />
        <FeaturedProducts />
        <Benefits />

        {/* CTA Banner */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative rounded-3xl overflow-hidden">
              <img
                src="https://readdy.ai/api/search-image?query=beautiful%20completed%20kenyan%20residential%20house%20with%20elegant%20red%20romano%20tile%20profile%20mabati%20roofing%20in%20sunshine%2C%20modern%20architecture%2C%20clean%20exterior%20walls%2C%20green%20garden%2C%20blue%20sky%20with%20clouds%2C%20upscale%20neighborhood%20kenya&width=1440&height=500&seq=cta1&orientation=landscape"
                alt="Beautiful mabati roof installation Kenya"
                className="w-full h-72 sm:h-96 object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 sm:px-8">
                <h2 className="text-3xl sm:text-5xl font-black text-white mb-4 max-w-2xl leading-tight">
                  Ready to <strong className="text-red-400">Transform</strong> Your Roof?
                </h2>
                <p className="text-gray-300 text-sm sm:text-base mb-7 max-w-lg">
                  Get started with Kenya&apos;s most trusted mabati supplier today. Fast delivery, quality guaranteed.
                </p>
                <div className="flex flex-wrap gap-3 justify-center">
                  <Link
                    to="/products"
                    className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold px-7 py-3.5 rounded-full text-sm transition-all duration-200 hover:scale-105 whitespace-nowrap"
                  >
                    <i className="ri-shopping-bag-3-line" />
                    Shop Now
                  </Link>
                  <a
                    href="https://wa.me/254713720383?text=Hello%2C%20I%20want%20to%20order%20mabati."
                    target="_blank"
                    rel="nofollow noreferrer"
                    className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold px-7 py-3.5 rounded-full text-sm transition-all duration-200 hover:scale-105 whitespace-nowrap"
                  >
                    <i className="ri-whatsapp-line" />
                    WhatsApp Order
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Testimonials />
        <TrackOrder />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
