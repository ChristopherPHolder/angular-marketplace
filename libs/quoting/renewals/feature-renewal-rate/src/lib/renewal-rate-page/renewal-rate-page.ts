import { Component, computed, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { QuoteRow } from '@marketplace/entities/quote/ui';
import { RenewalsStore } from '@marketplace/quoting/renewals/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const LINKS: readonly PageLink[] = [
  {
    path: 'quoting/renewals',
    label: 'Upcoming renewals',
    hint: 'Contracts ending soon, with their owner.',
  },
  {
    path: 'quoting/renewals/prepare-a-renewal',
    label: 'Prepare a renewal',
    hint: 'Start early enough to talk, not to panic.',
  },
  {
    path: 'quoting/renewals/record-a-churn-reason',
    label: 'Record a churn reason',
    hint: 'Note why a customer did not renew.',
  },
];

/** How many customers stay, and why others leave. */
@Component({
  selector: 'quoting-renewal-rate-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    QuoteRow,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './renewal-rate-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
    }
    ds-stat-group {
      display: block;
      margin-block-end: calc(var(--space) * 8);
    }
    ul {
      display: grid;
      gap: calc(var(--space) * 3);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    section,
    core-page-links {
      display: block;
      margin-block-start: calc(var(--space) * 8);
    }
    section h2 {
      margin-block-end: var(--space);
      font-size: 1.125rem;
    }
    section p {
      max-inline-size: 65ch;
      margin: 0;
      color: var(--color-text-muted);
    }
  `,
})
export class RenewalRatePage {
  private readonly store = inject(RenewalsStore);

  protected readonly quotes = this.store.quotes(() => REQUEST);
  protected readonly total = computed(() =>
    this.quotes.hasValue() ? this.quotes.value().total : undefined,
  );

  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Renewal rate',
      description: 'How many customers stay, and why others leave.',
      isPrivate: true,
    }));
  }
}
