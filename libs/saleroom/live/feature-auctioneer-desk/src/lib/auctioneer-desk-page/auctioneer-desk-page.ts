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
import { LotRow } from '@marketplace/entities/lot/ui';
import { LiveStore } from '@marketplace/saleroom/live/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Being described' },
  { status: 'open', label: 'Open for bids' },
  { status: 'sold', label: 'Sold' },
  { status: 'settled', label: 'Settled' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'saleroom/live',
    label: 'Live saleroom',
    hint: 'The lot on the block, the bids, and what comes next.',
  },
];

/** What the person at the rostrum needs: the next lots and their reserves. */
@Component({
  selector: 'saleroom-auctioneer-desk-page',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    LotRow,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './auctioneer-desk-page.html',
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
export class AuctioneerDeskPage {
  private readonly store = inject(LiveStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    open: this.store.count({ status: 'open' }),
    sold: this.store.count({ status: 'sold' }),
    settled: this.store.count({ status: 'settled' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Auctioneer desk',
      description:
        'What the person at the rostrum needs: the next lots and their reserves.',
      isPrivate: true,
    }));
  }
}
