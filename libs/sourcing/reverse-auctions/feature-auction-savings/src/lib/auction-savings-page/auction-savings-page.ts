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
import { AuctionSaleRow } from '@marketplace/entities/auction-sale/ui';
import { ReverseAuctionsStore } from '@marketplace/sourcing/reverse-auctions/data-access';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'planned', label: 'Planned' },
  { status: 'open', label: 'Open for bids' },
  { status: 'closed', label: 'Closed' },
  { status: 'settled', label: 'Settled' },
] as const;
const LINKS: readonly PageLink[] = [
  {
    path: 'sourcing/reverse-auctions',
    label: 'Reverse auctions',
    hint: 'Planned, running and finished bidding rounds.',
  },
  {
    path: 'sourcing/reverse-auctions/set-up-a-reverse-auction',
    label: 'Set up a reverse auction',
    hint: 'Choose what is bought and how bids must fall.',
  },
  {
    path: 'sourcing/reverse-auctions/invite-bidders-to-compete',
    label: 'Invite bidders to compete',
    hint: 'Only qualified suppliers should be on the list.',
  },
];

/** What the auctions saved against the starting price. */
@Component({
  selector: 'sourcing-auction-savings-page',
  imports: [
    AuctionSaleRow,
    EmptyState,
    ErrorMessage,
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
  templateUrl: './auction-savings-page.html',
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
export class AuctionSavingsPage {
  private readonly store = inject(ReverseAuctionsStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    planned: this.store.count({ status: 'planned' }),
    open: this.store.count({ status: 'open' }),
    closed: this.store.count({ status: 'closed' }),
    settled: this.store.count({ status: 'settled' }),
  };
  protected readonly states = STATES;
  protected readonly links = LINKS;

  constructor() {
    describePage(() => ({
      title: 'Auction savings',
      description: 'What the auctions saved against the starting price.',
      isPrivate: true,
    }));
  }
}
