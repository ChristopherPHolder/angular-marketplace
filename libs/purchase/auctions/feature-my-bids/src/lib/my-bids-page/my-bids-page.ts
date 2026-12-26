import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { AuctionsStore } from '@marketplace/purchase/auctions/data-access';
import { MyLots, myLots } from '@marketplace/purchase/auctions/util';
import { LotList } from '../lot-list/lot-list';

/** The most pressing first. */
const GROUPS: readonly {
  readonly name: keyof MyLots;
  readonly heading: string;
}[] = [
  { name: 'toPay', heading: 'Pay for what you won' },
  { name: 'running', heading: 'Running now' },
  { name: 'over', heading: 'Over' },
];

/** Everything somebody bid on. It follows what others bid while it is open. */
@Component({
  selector: 'purchase-my-bids-page',
  imports: [
    Button,
    EmptyState,
    ErrorMessage,
    LoadingState,
    LotList,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './my-bids-page.html',
  styles: `
    section {
      margin-block-end: calc(var(--space) * 8);
    }
    h2 {
      margin: 0 0 calc(var(--space) * 3);
      font: 600 1.375rem / 1.3 var(--font-heading);
    }
  `,
})
export class MyBidsPage {
  protected readonly groups = GROUPS;
  private readonly store = inject(AuctionsStore);

  protected readonly bids = this.store.list(() => ({
    side: 'buying',
    sort: '-placedAt',
    pageSize: 100,
  }));
  private readonly listings = this.store.lots(() =>
    this.bids.hasValue()
      ? [...new Set(this.bids.value().items.map(({ listingId }) => listingId))]
      : undefined,
  );
  /** Without the pictures, the rest still helps. */
  protected readonly lots = computed(() =>
    this.bids.hasValue()
      ? myLots(
          this.bids.value().items,
          this.listings.hasValue() ? this.listings.value() : [],
        )
      : undefined,
  );
  protected readonly isEmpty = computed(() => {
    const lots = this.lots();
    return lots && GROUPS.every(({ name }) => !lots[name].length);
  });

  constructor() {
    describePage(() => ({ title: 'My bids', isPrivate: true }));
  }
}
