import { Component, computed, inject } from '@angular/core';
import { CustomerPricesStore } from '@marketplace/contract-pricing/customer-prices/data-access';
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
import { CustomerPriceSheetPageFacts } from '../customer-price-sheet-page-facts/customer-price-sheet-page-facts';

/** What this customer pays for each product. */
@Component({
  selector: 'contract-pricing-customer-price-sheet-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    CustomerPriceSheetPageFacts,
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
  ],
  templateUrl: './customer-price-sheet-page.html',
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
export class CustomerPriceSheetPage {
  private readonly store = inject(CustomerPricesStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('contract-pricing.customer-prices.manage'),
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
        title: priceList ? priceListTitle(priceList) : 'Customer price sheet',
        description: 'What this customer pays for each product.',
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
