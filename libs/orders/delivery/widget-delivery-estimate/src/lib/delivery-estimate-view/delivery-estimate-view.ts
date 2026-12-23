import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Moment, Moments, StatusWay } from '@marketplace/core/processes/ui';
import { Link } from '@marketplace/design-system/link';
import {
  SHIPMENT_STATUSES,
  Shipment,
  ShipmentStatus,
} from '@marketplace/entities/shipment/model';
import { ShipmentTitlePipe } from '@marketplace/entities/shipment/ui';

/** What happens now, in words. */
const NEXT: Readonly<Partial<Record<ShipmentStatus, string>>> = {
  preparing: 'The seller packs it now.',
  sent: 'It is on its way to a depot near you.',
  delayed: 'It takes a little longer. We watch it for you.',
  'out-for-delivery': 'It is in the van. It comes before eight tonight.',
  delivered: 'It is with you, or with a neighbour.',
  returned: 'Nobody was there, so it went back. Write to the seller.',
  lost: 'We can’t find it. Your money is on its way back.',
};

/** Every state on its way, when it got there, and what happens next. */
@Component({
  selector: 'orders-delivery-estimate-view',
  imports: [Link, MarketLink, Moments, ShipmentTitlePipe, StatusWay, TextPipe],
  template: `<div class="head">
      <strong>{{ one() | shipmentTitle }}</strong>
      <a dsLink [coreMarketLink]="'orders/delivery/' + one().id">{{
        'Follow it' | text
      }}</a>
    </div>
    <core-status-way
      [status]="one().status"
      [statuses]="statuses"
      [way]="way"
    />
    @if (next(); as words) {
      <p>{{ words | text }}</p>
    }
    <core-moments [moments]="moments()" />`,
  styles: `
    .head {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: calc(var(--space) * 3);
      margin-block-end: calc(var(--space) * 3);
    }
    p {
      margin-block: calc(var(--space) * 3);
    }
  `,
})
export class DeliveryEstimateView {
  readonly one = input.required<Shipment>();

  protected readonly statuses = SHIPMENT_STATUSES;
  protected readonly way: readonly ShipmentStatus[] = [
    'preparing',
    'sent',
    'out-for-delivery',
    'delivered',
  ];
  protected readonly next = computed(() => NEXT[this.one().status]);
  protected readonly moments = computed((): readonly Moment[] => [
    { label: 'Sent', at: this.one().sentAt },
    { label: 'Expected', at: this.one().expectedAt },
  ]);
}
