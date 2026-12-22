import { Money } from '@marketplace/toolkit/money';

/** A thing described in the words of schema.org, for search engines. */
export interface StructuredData {
  readonly '@context': 'https://schema.org';
  readonly '@type': string;
  readonly [property: string]: unknown;
}

export interface ProductOffer {
  readonly name: string;
  readonly description?: string;
  /** Full addresses, the best one first. */
  readonly images?: readonly string[];
  readonly url: string;
  readonly price: Money;
  readonly isAvailable: boolean;
  readonly isNew?: boolean;
  readonly seller?: string;
  readonly brand?: string;
  /** Leave it out without reviews: search engines punish made-up ones. */
  readonly rating?: { readonly average: number; readonly count: number };
}

/** Lets a search result show the price, the stars and whether it's still there. */
export function describeOffer(offer: ProductOffer): StructuredData {
  const { price, rating, seller, brand, isNew } = offer;
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: offer.name,
    description: offer.description,
    image: offer.images,
    brand: brand && { '@type': 'Brand', name: brand },
    aggregateRating: rating?.count
      ? {
          '@type': 'AggregateRating',
          ratingValue: rating.average,
          reviewCount: rating.count,
        }
      : undefined,
    offers: {
      '@type': 'Offer',
      url: offer.url,
      price: price.amount.toFixed(2),
      priceCurrency: price.currency,
      availability: `https://schema.org/${offer.isAvailable ? 'InStock' : 'SoldOut'}`,
      itemCondition:
        isNew === undefined
          ? undefined
          : `https://schema.org/${isNew ? 'New' : 'Used'}Condition`,
      seller: seller && { '@type': 'Organization', name: seller },
    },
  };
}

/** Shows the path to a page in a search result, instead of its address. */
export function describeBreadcrumbs(
  steps: readonly { readonly name: string; readonly url: string }[],
): StructuredData {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: steps.map(({ name, url }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: url,
    })),
  };
}

const ESCAPES: Readonly<Record<string, string>> = {
  '<': '\\u003c',
  '>': '\\u003e',
  '&': '\\u0026',
};

/**
 * JSON that can go inside a `<script>`. A seller writes the title of a listing,
 * so `</script>` in it must not end ours.
 */
export function toScriptText(
  data: StructuredData | readonly StructuredData[],
): string {
  return JSON.stringify(data).replace(/[<>&]/g, (sign) => ESCAPES[sign] ?? '');
}
