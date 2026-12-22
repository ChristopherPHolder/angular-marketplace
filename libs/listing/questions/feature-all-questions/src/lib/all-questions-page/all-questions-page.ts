import { Component, computed, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Seo } from '@marketplace/core/seo/data-access';
import { Pagination } from '@marketplace/design-system/pagination';
import { QuestionsStore } from '@marketplace/listing/questions/data-access';
import { AllQuestionsPageEmpty } from '../all-questions-page-empty/all-questions-page-empty';
import { AllQuestionsPageFilterBar } from '../all-questions-page-filter-bar/all-questions-page-filter-bar';
import { AllQuestionsPageSkeleton } from '../all-questions-page-skeleton/all-questions-page-skeleton';
import { AllQuestionsPageTable } from '../all-questions-page-table/all-questions-page-table';
import { AllQuestionsPageToolbar } from '../all-questions-page-toolbar/all-questions-page-toolbar';

const PAGE_SIZE = 20;

const textOf = (value: string | undefined) => value ?? '';
/** Anything that isn't a page is the first one. */
const pageOf = (value: string | undefined) =>
  Math.max(1, Math.floor(Number(value)) || 1);
const withoutEmpty = (filters: object): Record<string, string> =>
  Object.fromEntries(Object.entries(filters).filter(([, value]) => value));

/**
 * All questions: Asked by buyers, answered by the seller.
 * What somebody looks for is in the address, so it can be shared and found
 * again.
 */
@Component({
  selector: 'listing-all-questions-page',
  imports: [
    AllQuestionsPageEmpty,
    AllQuestionsPageFilterBar,
    AllQuestionsPageSkeleton,
    AllQuestionsPageTable,
    AllQuestionsPageToolbar,
    ErrorMessage,
    PageLayout,
    Pagination,
    Slot,
    TextPipe,
  ],
  templateUrl: './all-questions-page.html',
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
export class AllQuestionsPage {
  private readonly store = inject(QuestionsStore);
  private readonly router = inject(Router);

  /** From the address: the words, the order, the page as p, and the filters. */
  readonly q = input('', { transform: textOf });
  readonly sort = input('-askedAt', {
    transform: (value: string | undefined) => value || '-askedAt',
  });
  readonly p = input(1, { transform: pageOf });
  readonly status = input('', { transform: textOf });

  protected readonly filters = computed(() => ({ status: this.status() }));
  private readonly request = computed(
    (): ListRequest => ({
      text: this.q(),
      sort: this.sort(),
      page: this.p(),
      pageSize: PAGE_SIZE,
      filters: { ...withoutEmpty(this.filters()) },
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
    Boolean(this.q() || this.status()),
  );

  constructor() {
    inject(Seo).describe({
      title: 'All questions',
      description: 'Asked by buyers, answered by the seller.',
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
    this.show({ q: '', status: '' });
  }
}
