import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { Moment, Moments, NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  AuctionSale,
  AuctionSaleStatus,
  auctionSaleTitle,
} from '@marketplace/entities/auction-sale/model';
import {
  AuctionSaleCard,
  AuctionSaleHighlight,
  AuctionSaleInspector,
  AuctionSaleLabel,
  AuctionSaleTitlePipe,
} from '@marketplace/entities/auction-sale/ui';
import { ReverseAuctionsStore } from '@marketplace/sourcing/reverse-auctions/data-access';
import { ReverseAuctionPageFacts } from '../reverse-auction-page-facts/reverse-auction-page-facts';
import { ReverseAuctionPageStory } from '../reverse-auction-page-story/reverse-auction-page-story';

/** The lots, the current lowest price and time left. */
@Component({
  selector: 'sourcing-reverse-auction-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    AuctionSaleCard,
    AuctionSaleHighlight,
    AuctionSaleInspector,
    AuctionSaleLabel,
    AuctionSaleTitlePipe,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    NextSteps,
    PageLayout,
    RecordHeading,
    ReverseAuctionPageFacts,
    ReverseAuctionPageStory,
    Slot,
    TextPipe,
  ],
  templateUrl: './reverse-auction-page.html',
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
export class ReverseAuctionPage {
  private readonly store = inject(ReverseAuctionsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('sourcing.reverse-auctions.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly auctionSale = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const auctionSale = this.auctionSale.hasValue()
      ? this.auctionSale.value()
      : undefined;
    return [
      { label: 'Starts', at: auctionSale?.startsAt },
      { label: 'Ends', at: auctionSale?.endsAt },
    ];
  });
  protected readonly steps = computed(() =>
    this.auctionSale.hasValue() &&
    this.permissions.can('sourcing.reverse-auctions.manage')
      ? this.store.steps(this.auctionSale.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const auctionSale = this.auctionSale.hasValue()
        ? this.auctionSale.value()
        : undefined;
      return {
        title: auctionSale ? auctionSaleTitle(auctionSale) : 'Reverse auction',
        description: auctionSale?.about,
        isPrivate: true,
      };
    });
  }

  protected async move(status: AuctionSaleStatus): Promise<void> {
    const auctionSale = this.auctionSale.value();
    if (!auctionSale) return;
    await this.moving.run(async () =>
      this.auctionSale.set(await this.store.move(auctionSale, status)),
    );
  }
  protected async save(changes: Partial<AuctionSale>): Promise<void> {
    const auctionSale = this.auctionSale.value();
    if (!auctionSale) return;
    await this.saving.run(async () =>
      this.auctionSale.set(await this.store.change(auctionSale.id, changes)),
    );
  }
}
