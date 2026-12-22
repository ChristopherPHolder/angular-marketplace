import { Component, computed, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Seo } from '@marketplace/core/seo/data-access';
import { Pagination } from '@marketplace/design-system/pagination';
import { ReviewsStore } from '@marketplace/listing/reviews/data-access';
import { AllReviewsPageEmpty } from '../all-reviews-page-empty/all-reviews-page-empty';
import { AllReviewsPageSkeleton } from '../all-reviews-page-skeleton/all-reviews-page-skeleton';
import { AllReviewsPageTable } from '../all-reviews-page-table/all-reviews-page-table';
import { AllReviewsPageToolbar } from '../all-reviews-page-toolbar/all-reviews-page-toolbar';

const PAGE_SIZE = 20;
/** What this page is about. Filters only narrow it down further. */
const ALWAYS = { status: 'published' };

const textOf = (value: string | undefined) => value ?? '';
/** Anything that isn't a page is the first one. */
const pageOf = (value: string | undefined) =>
  Math.max(1, Math.floor(Number(value)) || 1);

/**
 * All reviews: From people who really bought it.
 * What somebody looks for is in the address, so it can be shared and found
 * again.
 */
@Component({
  selector: 'listing-all-reviews-page',
  imports: [
    AllReviewsPageEmpty,
    AllReviewsPageSkeleton,
    AllReviewsPageTable,
    AllReviewsPageToolbar,
    ErrorMessage,
    PageLayout,
    Pagination,
    Slot,
    TextPipe,
  ],
  templateUrl: './all-reviews-page.html',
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
export class AllReviewsPage {
  private readonly store = inject(ReviewsStore);
  private readonly router = inject(Router);

  /** From the address: the words, the order, the page as p, and the filters. */
  readonly q = input('', { transform: textOf });
  readonly sort = input('-writtenAt', {
    transform: (value: string | undefined) => value || '-writtenAt',
  });
  readonly p = input(1, { transform: pageOf });

  private readonly request = computed(
    (): ListRequest => ({
      text: this.q(),
      sort: this.sort(),
      page: this.p(),
      pageSize: PAGE_SIZE,
      filters: ALWAYS,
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
  protected readonly isNarrowed = computed(() => Boolean(this.q()));

  constructor() {
    inject(Seo).describe({
      title: 'All reviews',
      description: 'From people who really bought it.',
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
    this.show({ q: '' });
  }
}
