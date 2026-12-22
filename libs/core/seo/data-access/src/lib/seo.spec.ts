import { MOCK_PLATFORM_LOCATION_CONFIG } from '@angular/common/testing';
import { DOCUMENT } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  MarketStore,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { describeOffer } from '@marketplace/core/seo/util';
import { Seo } from './seo';

const OFFER = describeOffer({
  name: 'Comet </script>',
  url: 'https://shop.example/sneakers/listing/1',
  price: { amount: 120, currency: 'EUR' },
  isAvailable: true,
});

describe(Seo, () => {
  it('describes the page for search engines and for sharing', () => {
    const { seo, page } = createSeo();

    seo.describe({
      title: 'Comet',
      description: 'A light running shoe',
      image: '/images/comet.jpg',
    });

    expect(page.title).toBe('Comet · Sneakers');
    expect(readMeta(page, 'name="description"')).toBe('A light running shoe');
    expect(readMeta(page, 'property="og:image"')).toBe(
      'https://shop.example/images/comet.jpg',
    );
  });

  it("says the market's name once on its start page", () => {
    const { seo, page } = createSeo();

    seo.describe({ title: 'Sneakers' });

    expect(page.title).toBe('Sneakers');
  });

  it('points copies of a page to the one without filters', () => {
    const { seo, page } = createSeo();

    seo.describe({ title: 'Search' });

    expect(page.querySelector('link[rel="canonical"]')).toHaveProperty(
      'href',
      'https://shop.example/sneakers/search',
    );
  });

  it('writes structured data that survives being sent as HTML', () => {
    const { seo, page } = createSeo();

    seo.describe({ title: 'Comet', structuredData: OFFER });

    const received = new DOMParser().parseFromString(
      page.documentElement.outerHTML,
      'text/html',
    );
    const script = received.querySelector('script[type="application/ld+json"]');
    expect(JSON.parse(script?.textContent ?? '')).toMatchObject({
      name: 'Comet </script>',
    });
  });

  it('forgets what the previous page said', () => {
    const { seo, page } = createSeo();
    seo.describe({
      title: 'Comet',
      description: 'A shoe',
      structuredData: OFFER,
    });

    seo.describe({ title: 'Bag', isPrivate: true });

    expect(readMeta(page, 'name="description"')).toBeUndefined();
    expect(readMeta(page, 'name="robots"')).toBe('noindex');
    expect(page.querySelector('script')).toBeNull();
  });

  function readMeta(page: Document, selector: string) {
    return page.querySelector<HTMLMetaElement>(`meta[${selector}]`)?.content;
  }

  /** A document of its own, so nothing stays behind in the shared one. */
  function createSeo() {
    const page = document.implementation.createHTMLDocument();
    TestBed.configureTestingModule({
      providers: [
        { provide: DOCUMENT, useValue: page },
        {
          provide: MOCK_PLATFORM_LOCATION_CONFIG,
          useValue: {
            startUrl: 'https://shop.example/sneakers/search?color=red',
          },
        },
      ],
    });
    TestBed.inject(MarketStore).use(mergeConfiguration({ name: 'Sneakers' }));
    return { seo: TestBed.inject(Seo), page };
  }
});
