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
import { NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { HomeStore } from '@marketplace/cross-border/home/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  Market,
  MarketStatus,
  marketTitle,
} from '@marketplace/entities/market/model';
import {
  MarketHighlight,
  MarketInspector,
  MarketLabel,
  MarketTile,
  MarketTitlePipe,
} from '@marketplace/entities/market/ui';
import { CountryFilePageFacts } from '../country-file-page-facts/country-file-page-facts';
import { CountryFilePageStory } from '../country-file-page-story/country-file-page-story';

/** What a country needs from us, and how it performs. */
@Component({
  selector: 'cross-border-country-file-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    CountryFilePageFacts,
    CountryFilePageStory,
    Each,
    LoadFailure,
    LoadingState,
    MarketHighlight,
    MarketInspector,
    MarketLabel,
    MarketTile,
    MarketTitlePipe,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './country-file-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class CountryFilePage {
  private readonly store = inject(HomeStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('cross-border.home.manage'),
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

  protected readonly steps = computed(() =>
    this.tradingMarket.hasValue() &&
    this.permissions.can('cross-border.home.manage')
      ? this.store.steps(this.tradingMarket.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const tradingMarket = this.tradingMarket.hasValue()
        ? this.tradingMarket.value()
        : undefined;
      return {
        title: tradingMarket ? marketTitle(tradingMarket) : 'Country file',
        description: tradingMarket?.claim,
        isPrivate: true,
      };
    });
  }

  protected async move(status: MarketStatus): Promise<void> {
    const tradingMarket = this.tradingMarket.value();
    if (!tradingMarket) return;
    await this.moving.run(async () =>
      this.tradingMarket.set(await this.store.move(tradingMarket, status)),
    );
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
