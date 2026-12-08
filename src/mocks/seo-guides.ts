export interface SEOGuide {
  slug: string;
  title: string;
  description: string;
  sections: { heading: string; body: string }[];
}

export const seoGuides: SEOGuide[] = [
  {
    slug: 'mabati-prices-per-metre-kenya',
    title: 'How Mabati Prices Per Metre Work in Kenya',
    description: 'Understand Roof Pro Superior Work’s per-metre sheet rates and how sheet length changes the total price.',
    sections: [
      { heading: 'Start with the listed rate', body: 'Roofing sheet rates in this catalogue are shown per metre. The glossy gauge 30 box profile is KSh 500 per metre, matt gauge 30 box profile is KSh 600 per metre, versatile gauge 28 is KSh 730 per metre, and versatile gauge 30 is KSh 630 per metre.' },
      { heading: 'Calculate the sheet price', body: 'Multiply the per-metre rate by the selected sheet length. For example, glossy gauge 30 at KSh 500 per metre costs KSh 1,000 for a 2 metre sheet and KSh 1,500 for a 3 metre sheet. The catalogue displays these calculated totals.' },
      { heading: 'Confirm the order total', body: 'The product subtotal does not include delivery. Share your destination, product, sheet length and quantity with Roof Pro Superior Work to confirm availability, delivery charges and the final amount.' },
    ],
  },
  {
    slug: '2m-vs-3m-mabati-sheets',
    title: 'Choosing Between 2 m and 3 m Mabati Sheets',
    description: 'Compare 2 metre and 3 metre sheet options using your roof measurements and the current listed rates.',
    sections: [
      { heading: 'Use the roof plan first', body: 'The right sheet length depends on the roof design and measurements. Ask your roofing fundi or designer to confirm the required sheet length and quantity before buying.' },
      { heading: 'Compare the listed totals', body: 'A 2 metre sheet uses two times the per-metre rate; a 3 metre sheet uses three times the rate. For glossy gauge 30 box profile, the listed totals are KSh 1,000 and KSh 1,500 respectively. For versatile gauge 28, they are KSh 1,460 and KSh 2,190.' },
      { heading: 'Check before ordering', body: 'Confirm the profile, gauge, finish, length and quantity on your order. Ask Roof Pro Superior Work about delivery options for your exact destination.' },
    ],
  },
  {
    slug: 'glossy-vs-matt-box-profile-gauge-30',
    title: 'Glossy vs Matt Gauge 30 Box Profile Mabati',
    description: 'Compare the listed glossy and matt gauge 30 box profile options and their prices per metre.',
    sections: [
      { heading: 'The listed options', body: 'Roof Pro Superior Work lists glossy gauge 30 box profile at KSh 500 per metre and matt gauge 30 box profile at KSh 600 per metre. Both are available as 2 metre and 3 metre sheet options in the catalogue.' },
      { heading: 'Compare sheet totals', body: 'At 2 metres, the listed totals are KSh 1,000 for glossy and KSh 1,200 for matt. At 3 metres, the totals are KSh 1,500 for glossy and KSh 1,800 for matt.' },
      { heading: 'Choose by project requirements', body: 'Choose the finish that suits your project and confirm colour availability, product specifications and delivery details directly before ordering.' },
    ],
  },
  {
    slug: 'versatile-gauge-28-mabati-price',
    title: 'Versatile Gauge 28 Mabati Price and Sheet Options',
    description: 'See the current KSh 730 per metre rate and calculated 2 metre and 3 metre totals for versatile gauge 28.',
    sections: [
      { heading: 'Current listed rate', body: 'Versatile gauge 28 is listed at KSh 730 per metre. The catalogue calculates KSh 1,460 for a 2 metre sheet and KSh 2,190 for a 3 metre sheet.' },
      { heading: 'Select the length from measurements', body: 'Have the roof dimensions and required sheet lengths confirmed before ordering. Sheet quantity depends on the actual roof layout and should be checked with your fundi or project professional.' },
      { heading: 'Ask for a delivery quote', body: 'When contacting Roof Pro Superior Work, include the gauge, sheet length, number of sheets and your delivery destination.' },
    ],
  },
  {
    slug: 'versatile-gauge-30-mabati-price',
    title: 'Versatile Gauge 30 Mabati Price and Sheet Options',
    description: 'See the current KSh 630 per metre rate and calculated 2 metre and 3 metre totals for versatile gauge 30.',
    sections: [
      { heading: 'Current listed rate', body: 'Versatile gauge 30 is listed at KSh 630 per metre. A 2 metre sheet totals KSh 1,260 and a 3 metre sheet totals KSh 1,890 at the listed rate.' },
      { heading: 'Confirm your specifications', body: 'Check the gauge and length on the product page against the measurements for your roofing project. Ask the supplier to confirm product availability before payment.' },
      { heading: 'Request the complete amount', body: 'The listed sheet total excludes delivery. Send your destination and required quantity to Roof Pro Superior Work to confirm the full order amount.' },
    ],
  },
  {
    slug: 'gauge-28-vs-gauge-30-mabati',
    title: 'Comparing Gauge 28 and Gauge 30 Mabati Options',
    description: 'Compare Roof Pro Superior Work’s versatile gauge 28 and gauge 30 prices without guessing at product specifications.',
    sections: [
      { heading: 'Compare the catalogue rates', body: 'Versatile gauge 28 is KSh 730 per metre; versatile gauge 30 is KSh 630 per metre. For a 2 metre length the totals are KSh 1,460 and KSh 1,260; for a 3 metre length they are KSh 2,190 and KSh 1,890.' },
      { heading: 'Check technical requirements', body: 'Gauge is a product specification, not a substitute for checking your roof design. Ask your fundi or designer which gauge is appropriate for the project.' },
      { heading: 'Order the exact variant', body: 'State the profile, gauge, length and quantity when requesting a quote so the product and price can be confirmed accurately.' },
    ],
  },
  {
    slug: 'how-to-estimate-roofing-sheet-quantity',
    title: 'How to Estimate the Number of Roofing Sheets',
    description: 'What measurements and roof-plan details to gather before asking for a mabati quantity estimate.',
    sections: [
      { heading: 'Gather roof measurements', body: 'Use the roof plan or ask a qualified roofing professional to measure each roof section. Include the dimensions, shape and any design features that affect how sheets are laid.' },
      { heading: 'Confirm coverage and overlap', body: 'Ask the supplier or installer for the effective cover width and required overlap for the specific product. Do not estimate sheet quantity from overall floor area alone.' },
      { heading: 'Request a checked list', body: 'Share the confirmed sheet lengths and quantities with Roof Pro Superior Work. Have the final material list checked before payment or dispatch.' },
    ],
  },
  {
    slug: 'what-to-include-in-mabati-delivery-quote',
    title: 'What to Include When Requesting a Mabati Delivery Quote',
    description: 'Prepare the product, quantity and destination details Roof Pro Superior Work needs to confirm a delivery quote.',
    sections: [
      { heading: 'List the products clearly', body: 'Include the product profile, gauge, finish where applicable, sheet length and number of sheets. List ridges and rolltops separately because they are priced per piece.' },
      { heading: 'Give an exact destination', body: 'Provide the county and the most specific delivery location available. This helps the team check delivery arrangements and provide the applicable transport charge.' },
      { heading: 'Confirm the final order', body: 'Ask the supplier to confirm product availability, product subtotal, delivery fee and estimated timing before making payment.' },
    ],
  },
  {
    slug: 'glossy-box-profile-price-by-length',
    title: 'Glossy Box Profile Mabati: 2 m and 3 m Prices',
    description: 'Compare the KSh 500 per metre glossy gauge 30 box profile rate across the two listed sheet lengths.',
    sections: [
      { heading: 'Rate and totals', body: 'Glossy gauge 30 box profile is listed at KSh 500 per metre. The 2 metre sheet is KSh 1,000 and the 3 metre sheet is KSh 1,500.' },
      { heading: 'Colour and quantity', body: 'Ask Roof Pro Superior Work to confirm the available colour and required quantity for your project. Use measurements approved by your roofing professional.' },
      { heading: 'Delivery', body: 'Share your delivery destination when requesting a quote. Delivery charges and timing are confirmed for the specific order and location.' },
    ],
  },
  {
    slug: 'matt-box-profile-price-by-length',
    title: 'Matt Box Profile Mabati: 2 m and 3 m Prices',
    description: 'Compare the KSh 600 per metre matt gauge 30 box profile rate across the two listed sheet lengths.',
    sections: [
      { heading: 'Rate and totals', body: 'Matt gauge 30 box profile is listed at KSh 600 per metre. The 2 metre sheet is KSh 1,200 and the 3 metre sheet is KSh 1,800.' },
      { heading: 'Specify the finish', body: 'Mention matt finish, gauge 30, sheet length and quantity when ordering. Confirm the selected product and current availability with the supplier.' },
      { heading: 'Get the delivered total', body: 'The listed product price does not include transport. Provide your exact destination so Roof Pro Superior Work can confirm delivery charges and timing.' },
    ],
  },
  {
    slug: 'roof-ridge-accessory-price-kenya',
    title: 'Gauge 30 Glossy Roof Ridge Price',
    description: 'Roof Pro Superior Work lists the glossy gauge 30 ridge at KSh 550 per piece; confirm the required quantity for your roof.',
    sections: [
      { heading: 'Price basis', body: 'The glossy gauge 30 ridge is listed at KSh 550 each. Unlike the roofing sheets, this accessory is priced per piece.' },
      { heading: 'Confirm how many you need', body: 'The number of ridge pieces depends on your roof design and the accessory dimensions. Ask your roofing professional to specify the required quantity.' },
      { heading: 'Add it to the same quote', body: 'Include the ridge quantity with your sheet order and provide the delivery destination to confirm the complete quote.' },
    ],
  },
  {
    slug: 'gauge-28-rolltop-price',
    title: 'Gauge 28 Rolltop Price Per Piece',
    description: 'The listed Roof Pro Superior Work price for a gauge 28 rolltop is KSh 800 per piece.',
    sections: [
      { heading: 'Current listed price', body: 'Gauge 28 rolltops are listed at KSh 800 each. Add the required quantity as separate pieces in your order.' },
      { heading: 'Match the accessory to the roof', body: 'Confirm the rolltop specification and quantity with your roofing professional before purchase. This page does not estimate how many pieces a roof requires.' },
      { heading: 'Request a delivered quote', body: 'Send the accessory quantity and your destination to Roof Pro Superior Work to confirm availability and delivery cost.' },
    ],
  },
  {
    slug: 'gauge-30-rolltop-price',
    title: 'Gauge 30 Rolltop Price Per Piece',
    description: 'The listed Roof Pro Superior Work price for a gauge 30 rolltop is KSh 700 per piece.',
    sections: [
      { heading: 'Current listed price', body: 'Gauge 30 rolltops are listed at KSh 700 each. The total is the listed unit price multiplied by the number of pieces.' },
      { heading: 'Check compatibility and quantity', body: 'Ask your fundi to confirm the correct accessory specification and quantity for the roof before ordering.' },
      { heading: 'Add to your mabati order', body: 'Share the rolltop quantity alongside the sheet specifications and delivery destination when you request a quote.' },
    ],
  },
  {
    slug: 'mabati-order-checklist-kenya',
    title: 'Online Mabati Order Checklist for Kenya',
    description: 'A simple checklist for ordering the correct mabati profile, gauge, length and accessories online.',
    sections: [
      { heading: 'Confirm product details', body: 'Write down the profile, gauge, finish, sheet length and quantity from the approved roof measurements. Include ridges or rolltops as separate piece quantities.' },
      { heading: 'Check the price calculation', body: 'For sheets, multiply the listed per-metre rate by the sheet length. Accessories use their own per-piece prices. Confirm the current total with the supplier.' },
      { heading: 'Confirm delivery before paying', body: 'Provide your county and exact destination, then confirm availability, transport fee, timing and payment instructions with Roof Pro Superior Work.' },
    ],
  },
  {
    slug: 'roofing-sheet-budget-planning',
    title: 'Planning a Mabati Roofing Materials Budget',
    description: 'Build a more complete mabati budget by separating sheet costs, accessories and delivery.',
    sections: [
      { heading: 'Start with the measured material list', body: 'Use a roof plan or checked measurements to identify sheet profiles, gauges, lengths and quantities. Add the accessory quantities specified by your roofing professional.' },
      { heading: 'Separate each cost', body: 'Calculate sheet totals using per-metre rates and the chosen lengths. Calculate ridges and rolltops at their per-piece rates. Keep delivery as a separate quote item.' },
      { heading: 'Allow for confirmation', body: 'Before committing, confirm current product availability, final quantities, delivery charges and any other project materials with the relevant suppliers and installer.' },
    ],
  },
];
