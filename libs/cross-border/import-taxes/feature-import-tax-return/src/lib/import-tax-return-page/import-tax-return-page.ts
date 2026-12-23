import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { ImportTaxesStore } from '@marketplace/cross-border/import-taxes/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { marketTitle } from '@marketplace/entities/market/model';
import {
  MarketHighlight,
  MarketInspector,
  MarketLabel,
  MarketTile,
  MarketTitlePipe,
} from '@marketplace/entities/market/ui';
import { ImportTaxReturnPageFacts } from '../import-tax-return-page-facts/import-tax-return-page-facts';
import { ImportTaxReturnPageStory } from '../import-tax-return-page-story/import-tax-return-page-story';

/** Sales, tax due and when it was filed. */
@Component({
  selector: 'cross-border-import-tax-return-page',
  imports: [
    ActionsMenu,
    Arrangement,
    Each,
    ImportTaxReturnPageFacts,
    ImportTaxReturnPageStory,
    LoadFailure,
    LoadingState,
    MarketHighlight,
    MarketInspector,
    MarketLabel,
    MarketTile,
    MarketTitlePipe,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './import-tax-return-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class ImportTaxReturnPage {
  private readonly store = inject(ImportTaxesStore);

  protected readonly id = injectRouteId();
  protected readonly tradingMarket = this.store.tradingMarket(this.id);
  private readonly around = this.store.markets(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  constructor() {
    describePage(() => {
      const tradingMarket = this.tradingMarket.hasValue()
        ? this.tradingMarket.value()
        : undefined;
      return {
        title: tradingMarket ? marketTitle(tradingMarket) : 'Import tax return',
        description: tradingMarket?.claim,
        isPrivate: true,
      };
    });
  }
}
