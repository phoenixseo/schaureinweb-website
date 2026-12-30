import { siteUrl } from '../data/site';

export interface Crumb {
  href?: string;
  label: string;
}

/** Absolute URL zu einem Pfad der Seite. */
export const absUrl = (path: string) => new URL(path, `${siteUrl}/`).href;

/** BreadcrumbList aus derselben Liste, die auch die Breadcrumbs-Komponente rendert. */
export function breadcrumbLd(items: Crumb[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.label,
      ...(it.href ? { item: absUrl(it.href) } : {}),
    })),
  };
}

/** ItemList mit Verweisen auf die gelisteten Seiten. */
export function itemListLd(items: { href: string; name: string }[]) {
  return {
    '@type': 'ItemList',
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      url: absUrl(it.href),
    })),
  };
}

/** CollectionPage (Verzeichnis, Branchen-, Ortsliste). */
export function collectionPageLd({
  path,
  name,
  description,
}: {
  path: string;
  name: string;
  description: string;
}) {
  return {
    '@type': 'CollectionPage',
    '@id': `${absUrl(path)}#webpage`,
    url: absUrl(path),
    name,
    description,
    inLanguage: 'de',
    isPartOf: { '@id': `${siteUrl}/#website` },
  };
}
