import { PlatformLocation } from '@angular/common';
import { DOCUMENT, Service, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { MarketStore } from '@marketplace/core/configuration/util';
import { StructuredData, toScriptText } from '@marketplace/core/seo/util';

export interface PageDescription {
  /** Without the market's name, which is added. */
  readonly title: string;
  readonly description?: string;
  /** For when somebody shares the page. */
  readonly image?: string;
  /** The page's main address, when it can be reached through several. */
  readonly canonical?: string;
  /** Keeps it out of search engines, for example a bag or an empty result. */
  readonly isPrivate?: boolean;
  readonly structuredData?: StructuredData | readonly StructuredData[];
}

/** Tells search engines and social networks what a page is. Also on the server. */
@Service()
export class Seo {
  private readonly document = inject(DOCUMENT);
  private readonly location = inject(PlatformLocation);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly market = inject(MarketStore);

  /** Replaces everything the previous page said. */
  describe(page: PageDescription): void {
    const { name } = this.market.configuration();
    const address = this.addressOf(page);
    const image = page.image && new URL(page.image, address).href;

    this.title.setTitle(name ? `${page.title} · ${name}` : page.title);
    this.setMeta('name', 'description', page.description);
    this.setMeta('name', 'robots', page.isPrivate ? 'noindex' : undefined);
    this.setMeta('property', 'og:title', page.title);
    this.setMeta('property', 'og:description', page.description);
    this.setMeta('property', 'og:site_name', name);
    this.setMeta('property', 'og:url', address);
    this.setMeta('property', 'og:image', image);
    this.setMeta(
      'name',
      'twitter:card',
      image ? 'summary_large_image' : 'summary',
    );
    this.findOrAdd('link', 'rel', 'canonical').setAttribute('href', address);
    this.setStructuredData(page.structuredData);
  }

  /** Without the query: filters and campaigns make copies of the same page. */
  private addressOf({ canonical }: PageDescription): string {
    const { origin, pathname } = new URL(this.location.href);
    return new URL(canonical ?? pathname, origin).href;
  }

  private setMeta(
    attribute: 'name' | 'property',
    name: string,
    content: string | undefined,
  ): void {
    if (content) this.meta.updateTag({ [attribute]: name, content });
    else this.meta.removeTag(`${attribute}="${name}"`);
  }

  private setStructuredData(data: PageDescription['structuredData']): void {
    const script = this.findOrAdd('script', 'type', 'application/ld+json');
    if (data) script.textContent = toScriptText(data);
    else script.remove();
  }

  private findOrAdd(tag: string, attribute: string, value: string): Element {
    const { head } = this.document;
    const existing = head.querySelector(`${tag}[${attribute}="${value}"]`);
    if (existing) return existing;
    const element = this.document.createElement(tag);
    element.setAttribute(attribute, value);
    return head.appendChild(element);
  }
}
