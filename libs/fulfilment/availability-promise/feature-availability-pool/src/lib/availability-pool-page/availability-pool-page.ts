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
  StockItem,
  StockItemStatus,
  stockItemTitle,
} from '@marketplace/entities/stock-item/model';
import {
  StockItemHighlight,
  StockItemInspector,
  StockItemLabel,
  StockItemTile,
  StockItemTitlePipe,
} from '@marketplace/entities/stock-item/ui';
import { AvailabilityPromiseStore } from '@marketplace/fulfilment/availability-promise/data-access';
import { AvailabilityPoolPageFacts } from '../availability-pool-page-facts/availability-pool-page-facts';

/** On hand, reserved, held back and free to sell. */
@Component({
  selector: 'fulfilment-availability-pool-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    AvailabilityPoolPageFacts,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    StockItemHighlight,
    StockItemInspector,
    StockItemLabel,
    StockItemTile,
    StockItemTitlePipe,
    TextPipe,
  ],
  templateUrl: './availability-pool-page.html',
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
export class AvailabilityPoolPage {
  private readonly store = inject(AvailabilityPromiseStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('fulfilment.availability-promise.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly stockItem = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const stockItem = this.stockItem.hasValue()
      ? this.stockItem.value()
      : undefined;
    return [
      { label: 'Best before', at: stockItem?.bestBefore },
      { label: 'Last counted', at: stockItem?.countedAt },
      { label: 'Updated', at: stockItem?.updatedAt },
    ];
  });
  protected readonly steps = computed(() =>
    this.stockItem.hasValue() &&
    this.permissions.can('fulfilment.availability-promise.manage')
      ? this.store.steps(this.stockItem.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const stockItem = this.stockItem.hasValue()
        ? this.stockItem.value()
        : undefined;
      return {
        title: stockItem ? stockItemTitle(stockItem) : 'Availability pool',
        description: 'On hand, reserved, held back and free to sell.',
        isPrivate: true,
      };
    });
  }

  protected async move(status: StockItemStatus): Promise<void> {
    const stockItem = this.stockItem.value();
    if (!stockItem) return;
    await this.moving.run(async () =>
      this.stockItem.set(await this.store.move(stockItem, status)),
    );
  }
  protected async save(changes: Partial<StockItem>): Promise<void> {
    const stockItem = this.stockItem.value();
    if (!stockItem) return;
    await this.saving.run(async () =>
      this.stockItem.set(await this.store.change(stockItem.id, changes)),
    );
  }
}
