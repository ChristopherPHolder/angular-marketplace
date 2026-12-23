import { Component, inject } from '@angular/core';
import { CompetitorWatchStore } from '@marketplace/contract-pricing/competitor-watch/data-access';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLink, PageLinks } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { ListingRow } from '@marketplace/entities/listing/ui';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'review', label: 'In review' },
  { status: 'live', label: 'Live' },
  { status: 'reserved', label: 'Reserved' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'contract-pricing/competitor-watch',
    label: 'Tracked competitor prices',
    hint: 'Offers elsewhere that you watch.',
  },
  {
    path: 'contract-pricing/competitor-watch/track-a-competitor-price',
    label: 'Track a competitor price',
    hint: 'Point us at an offer you want to watch.',
  },
  {
    path: 'contract-pricing/competitor-watch/set-a-matching-rule',
    label: 'Set a matching rule',
    hint: 'Say how to answer a cheaper offer.',
  },
];

/** Where you are cheaper and where you are not. */
@Component({
  selector: 'contract-pricing-price-position-page',
  imports: [
    EmptyState,
    ErrorMessage,
    ListingRow,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './price-position-page.html',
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
export class PricePositionPage {
  private readonly store = inject(CompetitorWatchStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    review: this.store.count({ status: 'review' }),
    live: this.store.count({ status: 'live' }),
    reserved: this.store.count({ status: 'reserved' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Price position',
      description: 'Where you are cheaper and where you are not.',
      isPrivate: true,
    }));
  }
}
