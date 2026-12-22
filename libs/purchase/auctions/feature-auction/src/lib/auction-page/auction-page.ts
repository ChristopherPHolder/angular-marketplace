import { Component, computed, inject } from '@angular/core';
import { ActionsMenu, MenuAction } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Moment, Moments } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { BidStatus, bidTitle } from '@marketplace/entities/bid/model';
import { AuctionsStore } from '@marketplace/purchase/auctions/data-access';
import { AuctionsNextSteps } from '@marketplace/purchase/auctions/ui';
import { AuctionPageHeader } from '../auction-page-header/auction-page-header';
import { AuctionPageMainSection } from '../auction-page-main-section/auction-page-main-section';
import { AuctionPageRelatedSection } from '../auction-page-related-section/auction-page-related-section';
import { AuctionPageSkeleton } from '../auction-page-skeleton/auction-page-skeleton';
import { AuctionPageSummary } from '../auction-page-summary/auction-page-summary';

const ACTIONS: readonly MenuAction[] = [
  { name: 'checkout.start', label: 'Go to checkout', icon: 'credit-card' },
];

/** Who leads, and how long it still takes. */
@Component({
  selector: 'purchase-auction-page',
  imports: [
    ActionsMenu,
    Alert,
    AuctionPageHeader,
    AuctionPageMainSection,
    AuctionPageRelatedSection,
    AuctionPageSkeleton,
    AuctionPageSummary,
    AuctionsNextSteps,
    LoadFailure,
    Moments,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './auction-page.html',
  styles: `
    .columns {
      display: grid;
      gap: calc(var(--space) * 8);
      margin-block: calc(var(--space) * 6);
    }
    .columns > div {
      display: grid;
      align-content: start;
      gap: calc(var(--space) * 8);
      min-inline-size: 0;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    @media (width >= 60rem) {
      .columns {
        grid-template-columns: minmax(0, 1fr) 22rem;
      }
      aside {
        position: sticky;
        inset-block-start: calc(var(--space) * 4);
        align-self: start;
      }
    }
  `,
})
export class AuctionPage {
  private readonly store = inject(AuctionsStore);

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
}
