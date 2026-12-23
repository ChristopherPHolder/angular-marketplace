import { Component, computed, inject } from '@angular/core';
import { ActionsMenu, MenuAction } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageLayout, RecordHeading, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Moment, Moments, NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Bid, BidStatus, bidTitle } from '@marketplace/entities/bid/model';
import {
  BidHighlight,
  BidInspector,
  BidLabel,
  BidTitlePipe,
} from '@marketplace/entities/bid/ui';
import { ListingCollection } from '@marketplace/entities/listing/ui';
import { AuctionsStore } from '@marketplace/purchase/auctions/data-access';
import { AuctionPageFacts } from '../auction-page-facts/auction-page-facts';
import { AuctionPageStory } from '../auction-page-story/auction-page-story';

const ACTIONS: readonly MenuAction[] = [
  {
    name: 'checkout.start',
    label: 'Go to checkout',
    icon: 'credit-card',
    isMain: true,
  },
];

/** Who leads, and how long it still takes. */
@Component({
  selector: 'purchase-auction-page',
  imports: [
    ActionsMenu,
    Alert,
    AuctionPageFacts,
    AuctionPageStory,
    BidHighlight,
    BidInspector,
    BidLabel,
    BidTitlePipe,
    ListingCollection,
    LoadFailure,
    LoadingState,
    Moments,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './auction-page.html',
  styles: `
    section {
      margin-block-start: calc(var(--space) * 8);
    }
    section:first-child {
      margin-block-start: 0;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class AuctionPage {
  private readonly store = inject(AuctionsStore);

  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly bid = this.store.one(this.id);
  private readonly around = this.store.listings(() => ({ pageSize: 4 }));
  protected readonly others = computed(() =>
    this.around.hasValue() ? this.around.value().items : [],
  );

  protected readonly actions = ACTIONS;
  protected readonly moments = computed((): readonly Moment[] => {
    const bid = this.bid.hasValue() ? this.bid.value() : undefined;
    return [
      { label: 'Placed', at: bid?.placedAt },
      { label: 'Auction ends', at: bid?.endsAt },
    ];
  });
  protected readonly steps = computed(() =>
    this.bid.hasValue() ? this.store.steps(this.bid.value()) : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const bid = this.bid.hasValue() ? this.bid.value() : undefined;
      return {
        title: bid ? bidTitle(bid) : 'Auction',
        description: 'Who leads, and how long it still takes.',
      };
    });
  }

  protected async move(status: BidStatus): Promise<void> {
    const bid = this.bid.value();
    if (!bid) return;
    await this.moving.run(async () =>
      this.bid.set(await this.store.move(bid, status)),
    );
  }
  protected async save(changes: Partial<Bid>): Promise<void> {
    const bid = this.bid.value();
    if (!bid) return;
    await this.saving.run(async () =>
      this.bid.set(await this.store.change(bid.id, changes)),
    );
  }
}
