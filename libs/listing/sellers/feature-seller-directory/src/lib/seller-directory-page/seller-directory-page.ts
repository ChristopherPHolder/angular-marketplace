import { Component, computed, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Seo } from '@marketplace/core/seo/data-access';
import { Pagination } from '@marketplace/design-system/pagination';
import { SellersStore } from '@marketplace/listing/sellers/data-access';
import { SellerDirectoryPageCards } from '../seller-directory-page-cards/seller-directory-page-cards';
import { SellerDirectoryPageEmpty } from '../seller-directory-page-empty/seller-directory-page-empty';
import { SellerDirectoryPageFilterBar } from '../seller-directory-page-filter-bar/seller-directory-page-filter-bar';
import { SellerDirectoryPageSkeleton } from '../seller-directory-page-skeleton/seller-directory-page-skeleton';
import { SellerDirectoryPageToolbar } from '../seller-directory-page-toolbar/seller-directory-page-toolbar';

const PAGE_SIZE = 24;
/** What this page is about. Filters only narrow it down further. */
const ALWAYS = { status: 'active' };

const textOf = (value: string | undefined) => value ?? '';
/** Anything that isn't a page is the first one. */
const pageOf = (value: string | undefined) =>
  Math.max(1, Math.floor(Number(value)) || 1);
const withoutEmpty = (filters: object): Record<string, string> =>
  Object.fromEntries(Object.entries(filters).filter(([, value]) => value));

/**
 * Seller directory: Everyone who sells here, with the best rated first.
 * What somebody looks for is in the address, so it can be shared and found
 * again.
 */
@Component({
  selector: 'listing-seller-directory-page',
  imports: [
    ErrorMessage,
    PageLayout,
    Pagination,
    SellerDirectoryPageCards,
    SellerDirectoryPageEmpty,
    SellerDirectoryPageFilterBar,
    SellerDirectoryPageSkeleton,
    SellerDirectoryPageToolbar,
    Slot,
    TextPipe,
  ],
  templateUrl: './seller-directory-page.html',
  styles: `
    .intro {
      display: grid;
      gap: calc(var(--space) * 2);
      margin-block-end: calc(var(--space) * 6);
    }
    h1,
    .intro p {
      margin: 0;
    }
    h1 {
      font-family: var(--font-heading);
      font-size: clamp(1.5rem, 1.2rem + 1.6vw, 2.25rem);
      line-height: 1.15;
    }
    .intro p {
      max-inline-size: 65ch;
      color: var(--color-text-muted);
    }
    ds-pagination {
      display: block;
      margin-block-start: calc(var(--space) * 6);
    }
  `,
})
export class SellerDirectoryPage {
  private readonly store = inject(SellersStore);
  private readonly router = inject(Router);

  /** From the address: the words, the order, the page as p, and the filters. */
  readonly q = input('', { transform: textOf });
  readonly sort = input('-rating', {
    transform: (value: string | undefined) => value || '-rating',
  });
  readonly p = input(1, { transform: pageOf });
  readonly kind = input('', { transform: textOf });

  protected readonly filters = computed(() => ({ kind: this.kind() }));
  private readonly request = computed(
    (): ListRequest => ({
      text: this.q(),
      sort: this.sort(),
      page: this.p(),
      pageSize: PAGE_SIZE,
      filters: { ...ALWAYS, ...withoutEmpty(this.filters()) },
    }),
  );
  protected readonly list = this.store.list(this.request);
  /** Nothing while it loads, or when that failed. */
  protected readonly shown = computed(() =>
    this.list.hasValue() ? this.list.value() : undefined,
  );
  protected readonly pageCount = computed(() =>
    Math.max(1, Math.ceil((this.shown()?.total ?? 0) / PAGE_SIZE)),
  );
  protected readonly isNarrowed = computed(() =>
    Boolean(this.q() || this.kind()),
  );

  constructor() {
    inject(Seo).describe({
      title: 'Seller directory',
      description: 'Everyone who sells here, with the best rated first.',
    });
  }

  /** Changes the address. A new question starts at the first page. */
  protected show(changes: Readonly<Record<string, string | number>>): void {
    void this.router.navigate([], {
      queryParams: Object.fromEntries(
        Object.entries({ p: undefined, ...changes }).map(([name, value]) => [
          name,
          value || undefined,
        ]),
      ),
      queryParamsHandling: 'merge',
    });
  }

  protected clear(): void {
    this.show({ q: '', kind: '' });
  }
}
