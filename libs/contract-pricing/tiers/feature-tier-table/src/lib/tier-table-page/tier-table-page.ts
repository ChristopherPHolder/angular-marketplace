import { Component, computed, inject } from '@angular/core';
import { TiersStore } from '@marketplace/contract-pricing/tiers/data-access';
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
import { Moment, Moments } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  PriceList,
  priceListTitle,
} from '@marketplace/entities/price-list/model';
import {
  PriceListHighlight,
  PriceListInspector,
  PriceListLabel,
  PriceListTile,
  PriceListTitlePipe,
} from '@marketplace/entities/price-list/ui';
import { TierTablePageFacts } from '../tier-table-page-facts/tier-table-page-facts';

/** The quantity steps and the price at each. */
@Component({
  selector: 'contract-pricing-tier-table-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    PageLayout,
    PriceListHighlight,
    PriceListInspector,
    PriceListLabel,
    PriceListTile,
    PriceListTitlePipe,
    RecordHeading,
    Slot,
    TextPipe,
    TierTablePageFacts,
  ],
  templateUrl: './tier-table-page.html',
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
export class TierTablePage {
  private readonly store = inject(TiersStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('contract-pricing.tiers.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly priceList = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const priceList = this.priceList.hasValue()
      ? this.priceList.value()
      : undefined;
    return [
      { label: 'Valid from', at: priceList?.validFrom },
      { label: 'Valid until', at: priceList?.validUntil },
    ];
  });

  constructor() {
    describePage(() => {
      const priceList = this.priceList.hasValue()
        ? this.priceList.value()
        : undefined;
      return {
        title: priceList ? priceListTitle(priceList) : 'Tier table',
        description: 'The quantity steps and the price at each.',
        isPrivate: true,
      };
    });
  }

  protected async save(changes: Partial<PriceList>): Promise<void> {
    const priceList = this.priceList.value();
    if (!priceList) return;
    await this.saving.run(async () =>
      this.priceList.set(await this.store.change(priceList.id, changes)),
    );
  }
}
