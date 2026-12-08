import { Link } from 'react-router-dom';
import { nyanzaCounties } from '../../mocks/counties-seo';

const WHATSAPP_NUMBER = '254713720383';

export default function Footer() {
  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=Hello%2C%20I%20would%20like%20to%20inquire%20about%20your%20mabati%20products.`;

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Upper Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <img
            src="https://public.readdy.ai/ai/img_res/98cf184d-bd8d-440e-af06-7e4cacb5f751.png"
            alt="Roof Pro Superior Work"
            className="h-12 w-auto object-contain mb-4 brightness-0 invert"
          />
          <p className="text-sm text-gray-400 leading-relaxed mb-5">
            Roof Pro Superior Work supplies glossy and matt box profile, versatile mabati, ridges and rolltops. Contact us to arrange delivery.
          </p>
          <a
            href={whatsappLink}
            target="_blank"
            rel="nofollow noreferrer"
            className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium px-4 py-2.5 rounded-full transition-colors duration-200 whitespace-nowrap"
          >
            <i className="ri-whatsapp-line text-base" />
            WhatsApp Us
          </a>
        </div>

        {/* Products */}
        <div>
          <h4 className="text-white font-semibold mb-5 text-sm tracking-wide uppercase">
            <a href="#products" className="hover:text-red-400 transition-colors">Our Products</a>
          </h4>
          <ul className="space-y-3 text-sm">
            {['Glossy Box Profile', 'Matt Box Profile', 'Versatile Mabati', 'Ridges', 'Rolltops', 'Gauge 28 Sheets', 'Gauge 30 Sheets'].map(item => (
              <li key={item}>
                <Link to="/products" className="hover:text-red-400 transition-colors duration-200">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold mb-5 text-sm tracking-wide uppercase">
            <a href="#links" className="hover:text-red-400 transition-colors">Quick Links</a>
          </h4>
          <ul className="space-y-3 text-sm">
            <li><Link to="/" className="hover:text-red-400 transition-colors duration-200">Home</Link></li>
            <li><Link to="/products" className="hover:text-red-400 transition-colors duration-200">Products</Link></li>
            <li><Link to="/mabati-delivery/nyanza" className="hover:text-red-400 transition-colors duration-200">Mabati delivery in Nyanza</Link></li>
            {nyanzaCounties.map(county => (
              <li key={county.slug}><Link to={`/mabati-delivery/${county.slug}`} className="hover:text-red-400 transition-colors duration-200">Mabati in {county.name}</Link></li>
            ))}
            <li><Link to="/cart" className="hover:text-red-400 transition-colors duration-200">My Cart</Link></li>
            <li><a href="#track-order" className="hover:text-red-400 transition-colors duration-200">Track Order</a></li>
            <li><a href="#faq" className="hover:text-red-400 transition-colors duration-200">FAQ</a></li>
            <li><a href="#contact" className="hover:text-red-400 transition-colors duration-200">Contact Us</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-semibold mb-5 text-sm tracking-wide uppercase">
            <a href="#reach-us" className="hover:text-red-400 transition-colors">Reach Us</a>
          </h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <span className="w-5 h-5 flex items-center justify-center flex-shrink-0 mt-0.5">
                <i className="ri-phone-line text-red-500" />
              </span>
              <div>
                <p className="text-gray-400 text-xs mb-0.5">Call / SMS</p>
                <a href="tel:+254713720383" className="text-white font-medium hover:text-red-400 transition-colors">+254 713 720 383</a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-5 h-5 flex items-center justify-center flex-shrink-0 mt-0.5">
                <i className="ri-map-pin-line text-red-500" />
              </span>
              <div>
                <p className="text-gray-400 text-xs mb-0.5">Location</p>
                <span className="text-white">Nairobi, Kenya</span>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-5 h-5 flex items-center justify-center flex-shrink-0 mt-0.5">
                <i className="ri-time-line text-red-500" />
              </span>
              <div>
                <p className="text-gray-400 text-xs mb-0.5">Working Hours</p>
                <span className="text-white">Mon – Sat: 7am – 6pm</span>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Lower Section */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} Roof Pro Superior Work. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            {[
              { icon: 'ri-facebook-fill', href: '#' },
              { icon: 'ri-instagram-line', href: '#' },
              { icon: 'ri-twitter-x-line', href: '#' },
              { icon: 'ri-whatsapp-line', href: whatsappLink },
            ].map(s => (
              <a
                key={s.icon}
                href={s.href}
                target="_blank"
                rel="nofollow noreferrer"
                className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-700 hover:border-red-500 hover:text-red-400 text-gray-400 transition-colors duration-200"
              >
                <i className={`${s.icon} text-sm`} />
              </a>
            ))}
          </div>
          <div className="flex gap-4 text-xs text-gray-500">
            <a href="#" rel="nofollow" className="hover:text-red-400 transition-colors">Privacy Policy</a>
            <a href="#" rel="nofollow" className="hover:text-red-400 transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
