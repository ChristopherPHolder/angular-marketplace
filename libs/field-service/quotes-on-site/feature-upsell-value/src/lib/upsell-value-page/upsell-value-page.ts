import { Component, inject } from '@angular/core';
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
import { QuotesOnSiteStore } from '@marketplace/field-service/quotes-on-site/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'requested', label: 'Requested' },
  { status: 'offered', label: 'Offered' },
  { status: 'accepted', label: 'Accepted' },
  { status: 'declined', label: 'Declined' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'field-service/quotes-on-site',
    label: 'On-site quotes',
    hint: 'Quotes made during visits.',
  },
  {
    path: 'field-service/quotes-on-site/quote-on-site',
    label: 'Quote on site',
    hint: 'Price extra work while you stand in front of it.',
  },
  {
    path: 'field-service/quotes-on-site/collect-a-signature',
    label: 'Collect a signature',
    hint: 'The customer agrees to the price on the spot.',
  },
];

/** What extra work adds. */
@Component({
  selector: 'field-service-upsell-value-page',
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
  templateUrl: './upsell-value-page.html',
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
export class UpsellValuePage {
  private readonly store = inject(QuotesOnSiteStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    requested: this.store.count({ status: 'requested' }),
    offered: this.store.count({ status: 'offered' }),
    accepted: this.store.count({ status: 'accepted' }),
    declined: this.store.count({ status: 'declined' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Upsell value',
      description: 'What extra work adds.',
      isPrivate: true,
    }));
  }
}
