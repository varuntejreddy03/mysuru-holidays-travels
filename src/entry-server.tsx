import { renderToString } from 'react-dom/server';
import App, { canonicalFor, routes } from './App';
import { BUSINESS, SITE_URL, faqs } from './data';

export function render(path: string) {
  const meta = routes.find((r) => r.path === path) ?? {
    path,
    title: `Page not found | ${BUSINESS}`,
    description: 'This page does not exist. See airport cabs, local packages and tour packages from Bangalore and Mysore.',
  };
  const html = renderToString(<App path={path} />);

  const graph: Record<string, unknown>[] = [
    {
      '@type': ['LocalBusiness', 'TaxiService'],
      '@id': `${SITE_URL}/#business`,
      name: BUSINESS,
      url: `${SITE_URL}/`,
      telephone: '+91 99029 97007',
      makesOffer: ['Bangalore airport pickup and drop','Local cab packages in Bangalore and Mysore','Tour packages from Bangalore and Mysore','Cab and vehicle hire'].map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
      areaServed: [
        { '@type': 'City', name: 'Bangalore' },
        { '@type': 'City', name: 'Mysore' },
      ],
    },
  ];
  if ('breadcrumb' in meta && meta.breadcrumb) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        ...meta.breadcrumb.map((b, i) => ({
          '@type': 'ListItem',
          position: i + 2,
          name: b.label,
          item: canonicalFor(b.href),
        })),
      ],
    });
  }
  if (path === '/faq') {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }

  return {
    html,
    title: meta.title,
    description: meta.description,
    canonical: canonicalFor(path),
    jsonLd: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }),
  };
}

export const routePaths = routes.map((r) => r.path);
export const siteUrl = SITE_URL;
