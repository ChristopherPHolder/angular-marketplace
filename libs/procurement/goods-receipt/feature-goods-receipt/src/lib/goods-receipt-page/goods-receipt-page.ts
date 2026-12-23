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
import { Shipment, shipmentTitle } from '@marketplace/entities/shipment/model';
import {
  ShipmentInspector,
  ShipmentLabel,
  ShipmentTile,
  ShipmentTitlePipe,
} from '@marketplace/entities/shipment/ui';
import { GoodsReceiptStore } from '@marketplace/procurement/goods-receipt/data-access';
import { GoodsReceiptPageFacts } from '../goods-receipt-page-facts/goods-receipt-page-facts';
import { GoodsReceiptPageStory } from '../goods-receipt-page-story/goods-receipt-page-story';

/** What was sent, what arrived and what differs. */
@Component({
  selector: 'procurement-goods-receipt-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    GoodsReceiptPageFacts,
    GoodsReceiptPageStory,
    LoadFailure,
    LoadingState,
    Moments,
    PageLayout,
    RecordHeading,
    ShipmentInspector,
    ShipmentLabel,
    ShipmentTile,
    ShipmentTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './goods-receipt-page.html',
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
export class GoodsReceiptPage {
  private readonly store = inject(GoodsReceiptStore);

  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly shipment = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const shipment = this.shipment.hasValue()
      ? this.shipment.value()
      : undefined;
    return [
      { label: 'Sent', at: shipment?.sentAt },
      { label: 'Arrives', at: shipment?.expectedAt },
    ];
  });

  constructor() {
    describePage(() => {
      const shipment = this.shipment.hasValue()
        ? this.shipment.value()
        : undefined;
      return {
        title: shipment ? shipmentTitle(shipment) : 'Goods receipt',
        description: 'What was sent, what arrived and what differs.',
        isPrivate: true,
      };
    });
  }

  protected async save(changes: Partial<Shipment>): Promise<void> {
    const shipment = this.shipment.value();
    if (!shipment) return;
    await this.saving.run(async () =>
      this.shipment.set(await this.store.change(shipment.id, changes)),
    );
  }
}
