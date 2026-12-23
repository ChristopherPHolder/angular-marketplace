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
import { Moment, Moments } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { shipmentTitle } from '@marketplace/entities/shipment/model';
import {
  ShipmentInspector,
  ShipmentLabel,
  ShipmentTile,
  ShipmentTitlePipe,
} from '@marketplace/entities/shipment/ui';
import { PickupsStore } from '@marketplace/shipping-desk/pickups/data-access';
import { CarrierPickupPageFacts } from '../carrier-pickup-page-facts/carrier-pickup-page-facts';
import { CarrierPickupPageStory } from '../carrier-pickup-page-story/carrier-pickup-page-story';

/** Time window, parcels and what was taken. */
@Component({
  selector: 'shipping-desk-carrier-pickup-page',
  imports: [
    ActionsMenu,
    Arrangement,
    CarrierPickupPageFacts,
    CarrierPickupPageStory,
    Each,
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
  templateUrl: './carrier-pickup-page.html',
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
export class CarrierPickupPage {
  private readonly store = inject(PickupsStore);

  protected readonly id = injectRouteId();
  protected readonly shipment = this.store.shipment(this.id);
  private readonly around = this.store.shipments(() => ({ pageSize: 5 }));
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
        title: shipment ? shipmentTitle(shipment) : 'Carrier pickup',
        description: 'Time window, parcels and what was taken.',
        isPrivate: true,
      };
    });
  }
}
