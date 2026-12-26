import { Component, computed, inject, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Link } from '@marketplace/design-system/link';
import { Shipment, SHIPMENT_KIND } from '@marketplace/entities/shipment/model';
import { DeliveryStore } from '@marketplace/orders/delivery/data-access';
import {
  driverReads,
  readPreferences,
} from '@marketplace/orders/delivery/util';

/** Who brings it, from where to where, and what the driver knows. */
@Component({
  selector: 'orders-parcel-facts',
  imports: [Link, MarketLink, NumberPipe, TextPipe],
  template: `<dl>
      <dt>{{ 'Tracking number' | text }}</dt>
      <dd class="number">{{ parcel().trackingNumber }}</dd>
      <dt>{{ 'Carrier' | text }}</dt>
      <dd>{{ parcel().carrier }}</dd>
      <dt>{{ 'From' | text }}</dt>
      <dd>{{ parcel().fromAddressName }}</dd>
      <dt>{{ 'To' | text }}</dt>
      <dd>{{ parcel().toAddressName }}</dd>
      <dt>{{ 'Weight' | text }}</dt>
      <dd>
        {{ parcel().weight | number: { style: 'unit', unit: 'kilogram' } }}
        @if (parcel().parcels > 1) {
          · {{ '{count} parcels' | text: { count: parcel().parcels } }}
        }
      </dd>
    </dl>
    <p>
      <a dsLink [coreMarketLink]="'orders/history/order/' + parcel().orderId">{{
        'See the order' | text
      }}</a>
    </p>
    @if (driver(); as words) {
      <section>
        <h2>{{ 'What the driver reads' | text }}</h2>
        <p>{{ words | text: { where: preferences().where } }}</p>
        <a dsLink coreMarketLink="orders/delivery/delivery-preferences">{{
          'Change it' | text
        }}</a>
      </section>
    }`,
  styles: `
    dl {
      display: grid;
      grid-template-columns: auto 1fr;
      gap: calc(var(--space) * 2) calc(var(--space) * 5);
      margin: 0;
    }
    dt {
      color: var(--color-text-muted);
    }
    dd {
      min-inline-size: 0;
      margin: 0;
      overflow-wrap: anywhere;
    }
    .number {
      font-variant-numeric: tabular-nums;
      user-select: all;
    }
    section {
      margin-block-start: calc(var(--space) * 6);
      padding: calc(var(--space) * 4);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
    }
    h2 {
      margin: 0;
      font: 600 1rem / 1.3 var(--font-heading);
    }
  `,
})
export class ParcelFacts {
  readonly parcel = input.required<Shipment>();

  private readonly kept = inject(DeliveryStore).settings(
    'delivery-preferences',
  );
  protected readonly preferences = computed(() =>
    readPreferences(this.kept.hasValue() ? this.kept.value() : undefined),
  );
  /** Only while it can still change something. */
  protected readonly driver = computed(() =>
    this.kept.hasValue() && SHIPMENT_KIND.isOpen(this.parcel())
      ? driverReads(this.preferences())
      : undefined,
  );
}
