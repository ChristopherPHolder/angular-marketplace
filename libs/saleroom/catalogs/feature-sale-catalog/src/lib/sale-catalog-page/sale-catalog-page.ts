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
import { Moment, Moments } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  AuctionSale,
  auctionSaleTitle,
} from '@marketplace/entities/auction-sale/model';
import {
  AuctionSaleCard,
  AuctionSaleHighlight,
  AuctionSaleInspector,
  AuctionSaleLabel,
  AuctionSaleTitlePipe,
} from '@marketplace/entities/auction-sale/ui';
import { CatalogsStore } from '@marketplace/saleroom/catalogs/data-access';
import { SaleCatalogPageFacts } from '../sale-catalog-page-facts/sale-catalog-page-facts';
import { SaleCatalogPageStory } from '../sale-catalog-page-story/sale-catalog-page-story';

/** When it is, how to bid, and what comes up. */
@Component({
  selector: 'saleroom-sale-catalog-page',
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
    PageLayout,
    RecordHeading,
    SaleCatalogPageFacts,
    SaleCatalogPageStory,
    Slot,
    TextPipe,
  ],
  templateUrl: './sale-catalog-page.html',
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
export class SaleCatalogPage {
  private readonly store = inject(CatalogsStore);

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

  constructor() {
    describePage(() => {
      const auctionSale = this.auctionSale.hasValue()
        ? this.auctionSale.value()
        : undefined;
      return {
        title: auctionSale ? auctionSaleTitle(auctionSale) : 'Sale catalog',
        description: auctionSale?.about,
        image: auctionSale?.cover?.src,
      };
    });
  }

  protected async save(changes: Partial<AuctionSale>): Promise<void> {
    const auctionSale = this.auctionSale.value();
    if (!auctionSale) return;
    await this.saving.run(async () =>
      this.auctionSale.set(await this.store.change(auctionSale.id, changes)),
    );
  }
}
