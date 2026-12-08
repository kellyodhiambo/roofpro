import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const origin = 'https://www.roofpro.co.ke';
const brand = 'Roof Pro Superior Work';
const vite = await createServer({
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true },
});

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function setMeta(html, attribute, name, content) {
  const pattern = new RegExp(`<meta\\s+${attribute}="${name}"[^>]*>`);
  return html.replace(pattern, `<meta ${attribute}="${name}" content="${escapeHtml(content)}" />`);
}

try {
  const [
    { default: ProductDetail },
    { products, getProductSlug },
    { CountyLanding, CountyProductLanding, NyanzaLanding, SEOGuidePage },
    { nyanzaCounties, nyanzaIntro },
    { seoGuides },
    { CartProvider },
  ] = await Promise.all([
    vite.ssrLoadModule('/src/pages/products/detail.tsx'),
    vite.ssrLoadModule('/src/mocks/products.ts'),
    vite.ssrLoadModule('/src/pages/seo/local-pages.tsx'),
    vite.ssrLoadModule('/src/mocks/counties-seo.ts'),
    vite.ssrLoadModule('/src/mocks/seo-guides.ts'),
    vite.ssrLoadModule('/src/context/CartContext.tsx'),
  ]);
  const { MemoryRouter, Route, Routes } = await import('react-router-dom');
  const template = await readFile(path.resolve('dist/index.html'), 'utf8');
  const sitemapUrls = [`${origin}/`, `${origin}/products`];

  async function renderPage({ route, pattern, element, title, description, output }) {
    const app = React.createElement(
      MemoryRouter,
      { initialEntries: [route] },
      React.createElement(
        CartProvider,
        null,
        React.createElement(
          Routes,
          null,
          React.createElement(Route, { path: pattern, element }),
        ),
      ),
    );
    const markup = renderToString(app);
    const url = `${origin}${route}`;
    let html = template.replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
    html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
    html = setMeta(html, 'name', 'description', description);
    html = setMeta(html, 'property', 'og:title', title);
    html = setMeta(html, 'property', 'og:description', description);
    html = setMeta(html, 'property', 'og:url', url);
    html = html.replace(/<link\s+rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`);

    const outputPath = path.resolve('dist', output, 'index.html');
    await mkdir(path.dirname(outputPath), { recursive: true });
    await writeFile(outputPath, html);
    sitemapUrls.push(url);
  }

  for (const product of products) {
    const slug = getProductSlug(product);
    const route = `/products/${slug}`;
    const title = `${product.name}, Gauge ${product.gauge} ${product.length} | ${brand}`;
    const description = `${product.description} Price: KSh ${product.price.toLocaleString()} per ${product.unitLabel}${product.pricePerMeter ? ` (KSh ${product.pricePerMeter.toLocaleString()} per metre)` : ''}. Order online from ${brand} and arrange delivery across Kenya.`;
    await renderPage({
      route,
      pattern: '/products/:slug',
      element: React.createElement(ProductDetail),
      title,
      description,
      output: `products/${slug}`,
    });
  }

  await renderPage({
    route: '/mabati-delivery/nyanza',
    pattern: '/mabati-delivery/nyanza',
    element: React.createElement(NyanzaLanding),
    title: `Mabati Delivery in Nyanza, Kenya | ${brand}`,
    description: nyanzaIntro,
    output: 'mabati-delivery/nyanza',
  });

  for (const county of nyanzaCounties) {
    const countyRoute = `/mabati-delivery/${county.slug}`;
    await renderPage({
      route: countyRoute,
      pattern: '/mabati-delivery/:county',
      element: React.createElement(CountyLanding),
      title: `Mabati Prices and Delivery in ${county.name} | ${brand}`,
      description: county.summary,
      output: `mabati-delivery/${county.slug}`,
    });

    for (const product of products) {
      const productSlug = getProductSlug(product);
      const route = `${countyRoute}/${productSlug}`;
      const description = `Order ${product.name.toLowerCase()} gauge ${product.gauge}, ${product.length}, for ${county.name}. Listed at KSh ${product.price.toLocaleString()} per ${product.unitLabel}${product.pricePerMeter ? ` (KSh ${product.pricePerMeter.toLocaleString()} per metre)` : ''}. Confirm delivery details with ${brand}.`;
      await renderPage({
        route,
        pattern: '/mabati-delivery/:county/:product',
        element: React.createElement(CountyProductLanding),
        title: `${product.name} Gauge ${product.gauge} in ${county.name} | ${brand}`,
        description,
        output: `mabati-delivery/${county.slug}/${productSlug}`,
      });
    }
  }

  for (const guide of seoGuides) {
    const route = `/guides/${guide.slug}`;
    await renderPage({
      route,
      pattern: '/guides/:slug',
      element: React.createElement(SEOGuidePage),
      title: `${guide.title} | ${brand}`,
      description: guide.description,
      output: `guides/${guide.slug}`,
    });
  }

  if (sitemapUrls.length < 100 || new Set(sitemapUrls).size !== sitemapUrls.length) {
    throw new Error(`Expected at least 100 unique indexable URLs, generated ${sitemapUrls.length}.`);
  }

  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemapUrls.map(url => `  <url><loc>${url}</loc></url>`),
    '</urlset>',
    '',
  ].join('\n');
  await Promise.all([
    writeFile(path.resolve('dist/sitemap.xml'), sitemap),
    writeFile(path.resolve('public/sitemap.xml'), sitemap),
  ]);
  console.log(`Pre-rendered ${sitemapUrls.length} unique SEO pages and updated sitemap.xml.`);
} finally {
  await vite.close();
}
