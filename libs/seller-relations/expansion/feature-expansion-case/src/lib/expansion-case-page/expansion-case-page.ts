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
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Market, marketTitle } from '@marketplace/entities/market/model';
import {
  MarketHighlight,
  MarketInspector,
  MarketLabel,
  MarketTile,
  MarketTitlePipe,
} from '@marketplace/entities/market/ui';
import { ExpansionStore } from '@marketplace/seller-relations/expansion/data-access';
import { ExpansionCasePageFacts } from '../expansion-case-page-facts/expansion-case-page-facts';
import { ExpansionCasePageStory } from '../expansion-case-page-story/expansion-case-page-story';

/** What one market offers and asks of a new seller. */
@Component({
  selector: 'seller-relations-expansion-case-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    ExpansionCasePageFacts,
    ExpansionCasePageStory,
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
  templateUrl: './expansion-case-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class ExpansionCasePage {
  private readonly store = inject(ExpansionStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('seller-relations.expansion.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly tradingMarket = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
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
        title: tradingMarket ? marketTitle(tradingMarket) : 'Expansion case',
        description: tradingMarket?.claim,
        isPrivate: true,
      };
    });
  }

  protected async save(changes: Partial<Market>): Promise<void> {
    const tradingMarket = this.tradingMarket.value();
    if (!tradingMarket) return;
    await this.saving.run(async () =>
      this.tradingMarket.set(
        await this.store.change(tradingMarket.id, changes),
      ),
    );
  }
}
