import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const origin = 'https://www.roofpro.co.ke';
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
  const [{ default: ProductDetail }, { products, getProductSlug }, { CartProvider }] = await Promise.all([
    vite.ssrLoadModule('/src/pages/products/detail.tsx'),
    vite.ssrLoadModule('/src/mocks/products.ts'),
    vite.ssrLoadModule('/src/context/CartContext.tsx'),
  ]);
  const { MemoryRouter, Route, Routes } = await import('react-router-dom');
  const template = await readFile(path.resolve('dist/index.html'), 'utf8');
  const sitemapUrls = [`${origin}/`, `${origin}/products`];

  for (const product of products) {
    const slug = getProductSlug(product);
    const url = `${origin}/products/${slug}`;
    const title = `${product.name}, Gauge ${product.gauge} ${product.length} | RoofPro Kenya`;
    const description = `${product.description} Price: KSh ${product.price.toLocaleString()} per ${product.unitLabel}${product.pricePerMeter ? ` (KSh ${product.pricePerMeter.toLocaleString()} per metre)` : ''}. Order online from RoofPro and arrange delivery across Kenya.`;
    const page = React.createElement(
      MemoryRouter,
      { initialEntries: [`/products/${slug}`] },
      React.createElement(
        CartProvider,
        null,
        React.createElement(
          Routes,
          null,
          React.createElement(Route, { path: '/products/:slug', element: React.createElement(ProductDetail) }),
        ),
      ),
    );
    const markup = renderToString(page);
    let html = template.replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
    html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
    html = setMeta(html, 'name', 'description', description);
    html = setMeta(html, 'property', 'og:title', title);
    html = setMeta(html, 'property', 'og:description', description);
    html = setMeta(html, 'property', 'og:url', url);
    html = html.replace(/<link\s+rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`);

    const output = path.resolve('dist', 'products', slug, 'index.html');
    await mkdir(path.dirname(output), { recursive: true });
    await writeFile(output, html);
    sitemapUrls.push(url);
  }

  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemapUrls.map(url => `  <url><loc>${url}</loc></url>`),
    '</urlset>',
    '',
  ].join('\n');
  await writeFile(path.resolve('dist/sitemap.xml'), sitemap);
  console.log(`Pre-rendered ${products.length} product pages and updated sitemap.xml.`);
} finally {
  await vite.close();
}