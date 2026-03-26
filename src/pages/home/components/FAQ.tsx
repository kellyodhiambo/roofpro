
import { useState } from 'react';

const faqs = [
  {
    question: 'Which counties do you deliver to?',
    answer:
      'We deliver to 41 counties across Kenya, covering all regions except the Coastal region (Mombasa, Kwale, Kilifi, Tana River, Lamu, and Taita Taveta). Delivery takes 24–72 hours depending on your location.',
  },
  {
    question: 'How is the delivery fee calculated?',
    answer:
      'Delivery fees depend on your county and the quantity of mabati ordered. Orders above 100 sheets qualify for free delivery in Nairobi. For upcountry deliveries, a flat delivery fee is applied based on distance.',
  },
  {
    question: 'How many sheets do I need for my house?',
    answer:
      'Our team can help you calculate the exact number of sheets required. Generally, for a standard 3-bedroom house, you\'ll need between 80–150 sheets depending on roof area, pitch, and sheet length. WhatsApp us for a free calculation.',
  },
  {
    question: 'What payment methods do you accept?',
    answer:
      'We accept M-Pesa, bank transfers, and cash on delivery (select areas). Payment is confirmed before dispatch for upcountry orders. Nairobi orders can be pay-on-delivery.',
  },
  {
    question: 'What is the difference between Gauge 30, 28, and 26?',
    answer:
      'Gauge refers to the thickness — lower gauge = thicker & stronger sheet. Gauge 30 (0.30mm) is standard for residential homes. Gauge 28 (0.35mm) is heavy-duty for commercial use. Gauge 26 (0.40mm) is industrial-grade for extreme conditions.',
  },
  {
    question: 'Do you offer installation services?',
    answer:
      'We connect you with trusted certified roofing contractors in your area. While we don\'t directly install, our network of experienced fundi can handle any size project. Ask us for referrals when ordering.',
  },
  {
    question: 'What warranty do the mabati sheets come with?',
    answer:
      'All our products come with manufacturer warranties: 8 years for standard corrugated (Gauge 30), 12–15 years for heavy-duty (Gauge 28), and lifetime warranty for industrial-grade (Gauge 26) sheets.',
  },
  {
    question: 'Can I return or exchange sheets?',
    answer:
      'Yes. We accept returns within 7 days for unused, undamaged sheets in original condition. Damaged or cut sheets cannot be returned. Contact us via WhatsApp to initiate a return.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block bg-red-100 text-red-700 text-xs font-bold px-4 py-1.5 rounded-full tracking-widest uppercase mb-4">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-500 text-base max-w-lg mx-auto">
            Everything you need to know about our mabati, delivery, pricing, and installation.
          </p>
        </div>

        {/* Accordion */}
        <div className="flex flex-col gap-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl border border-gray-100 overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer hover:bg-gray-50 transition-colors duration-200"
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              >
                <span className="text-sm font-bold text-gray-900 flex-1">{faq.question}</span>
                <span className="w-7 h-7 flex items-center justify-center rounded-full bg-gray-100 flex-shrink-0">
                  <i
                    className={`text-sm transition-transform duration-300 ${
                      openIndex === idx ? 'ri-subtract-line text-red-600' : 'ri-add-line text-gray-600'
                    }`}
                  />
                </span>
              </button>
              {openIndex === idx && (
                <div className="px-6 pb-5 text-sm text-gray-600 leading-relaxed border-t border-gray-50 pt-4">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <p className="text-gray-500 text-sm mb-4">Still have questions?</p>
          <a
            href="https://wa.me/254713720383?text=Hello%2C%20I%20have%20a%20question%20about%20your%20mabati%20products."
            target="_blank"
            rel="nofollow noreferrer"
            className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-4 rounded-full text-sm transition-all duration-200 hover:scale-105 whitespace-nowrap"
          >
            <i className="ri-whatsapp-line" />
            Ask on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
