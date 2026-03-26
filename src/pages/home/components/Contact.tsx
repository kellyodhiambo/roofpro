import { useState, useRef } from 'react';
import type { FormEvent } from 'react';

const FORM_URL = 'https://readdy.ai/api/form/d723ekplum2co2q1g1fg';
const WHATSAPP_NUMBER = '254713720383';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const form = e.currentTarget;
    const data = new FormData(form);
    const body = new URLSearchParams();
    data.forEach((value, key) => {
      body.append(key, value.toString());
    });
    try {
      await fetch(FORM_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });
      setSubmitted(true);
      form.reset();
    } catch {
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left */}
          <div>
            <span className="inline-block bg-red-100 text-red-700 text-xs font-bold px-4 py-1.5 rounded-full tracking-widest uppercase mb-4">
              Get in Touch
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4">
              We&apos;re Ready to Help
            </h2>
            <p className="text-gray-500 text-base mb-8 leading-relaxed">
              Have questions about our mabati products, pricing, or delivery? Our team is available 7 days a week. Reach out through any of these channels.
            </p>

            <div className="flex flex-col gap-5 mb-8">
              {[
                {
                  icon: 'ri-phone-line',
                  label: 'Call / SMS',
                  value: '+254 713 720 383',
                  href: 'tel:+254713720383',
                  color: 'bg-red-50 text-red-600',
                },
                {
                  icon: 'ri-whatsapp-line',
                  label: 'WhatsApp',
                  value: '+254 713 720 383',
                  href: `https://wa.me/${WHATSAPP_NUMBER}?text=Hello%2C%20I%20would%20like%20to%20know%20more%20about%20your%20mabati.`,
                  color: 'bg-green-50 text-green-700',
                },
                {
                  icon: 'ri-map-pin-line',
                  label: 'Location',
                  value: 'Nairobi, Kenya (Nationwide Delivery)',
                  href: '#',
                  color: 'bg-orange-50 text-orange-600',
                },
                {
                  icon: 'ri-time-line',
                  label: 'Working Hours',
                  value: 'Monday – Saturday: 7:00 AM – 6:00 PM',
                  href: '#',
                  color: 'bg-blue-50 text-blue-700',
                },
              ].map(item => (
                <div key={item.label} className="flex items-center gap-4">
                  <div className={`w-12 h-12 ${item.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <i className={`${item.icon} text-xl`} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-medium">{item.label}</p>
                    <a
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'nofollow noreferrer' : undefined}
                      className="text-sm font-semibold text-gray-900 hover:text-red-600 transition-colors duration-200"
                    >
                      {item.value}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hello%2C%20I%20would%20like%20to%20order%20mabati%20sheets.`}
              target="_blank"
              rel="nofollow noreferrer"
              className="inline-flex items-center gap-3 bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-4 rounded-full text-sm transition-all duration-200 hover:scale-105 whitespace-nowrap"
            >
              <i className="ri-whatsapp-line text-lg" />
              Chat on WhatsApp Now
            </a>
          </div>

          {/* Right - Form */}
          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
            <h3 className="text-xl font-black text-gray-900 mb-6">Send Us a Message</h3>

            {submitted ? (
              <div className="text-center py-10">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-check-line text-3xl text-green-600" />
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">Message Sent!</h4>
                <p className="text-sm text-gray-500 mb-4">We&apos;ll get back to you within 30 minutes.</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-red-600 font-semibold text-sm hover:underline cursor-pointer whitespace-nowrap"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                data-readdy-form
                className="flex flex-col gap-4"
              >
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">Full Name *</label>
                  <input
                    type="text"
                    name="full_name"
                    required
                    placeholder="e.g. James Mwangi"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="+254 7XX XXX XXX"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">Email (optional)</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="youremail@example.com"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">Message *</label>
                  <textarea
                    name="message"
                    required
                    maxLength={500}
                    rows={4}
                    placeholder="Tell us about your roofing project..."
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white resize-none"
                  />
                  <p className="text-xs text-gray-400 mt-1">Max 500 characters</p>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white font-bold py-4 rounded-full text-sm transition-colors duration-200 cursor-pointer whitespace-nowrap"
                >
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
