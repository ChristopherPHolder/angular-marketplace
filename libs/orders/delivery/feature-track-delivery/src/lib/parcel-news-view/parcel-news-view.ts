import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { StatusWay } from '@marketplace/core/processes/ui';
import { Alert } from '@marketplace/design-system/alert';
import {
  SHIPMENT_STATUSES,
  Shipment,
  ShipmentStatus,
} from '@marketplace/entities/shipment/model';
import { parcelNews } from '@marketplace/orders/delivery/util';

/** Ways that end early have their own words and no steps to come. */
const WAY: readonly ShipmentStatus[] = [
  'preparing',
  'sent',
  'out-for-delivery',
  'delivered',
];

/** The answer to “when is it here?”, before anything else. */
@Component({
  selector: 'orders-parcel-news',
  imports: [Alert, DatePipe, StatusWay, TextPipe],
  template: `<h1>{{ news().heading | text: { day: day() | date } }}</h1>
    @if (news().tone === 'info' || news().tone === 'success') {
      <p>{{ news().text | text }}</p>
    } @else {
      <ds-alert [tone]="news().tone">{{ news().text | text }}</ds-alert>
    }
    @if (isOnTheWay()) {
      <core-status-way
        [status]="parcel().status"
        [statuses]="statuses"
        [way]="way"
      />
    }`,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
      margin-block-end: calc(var(--space) * 6);
    }
    h1 {
      margin: 0;
      font: 700 clamp(1.5rem, 5vw, 2.25rem) / 1.2 var(--font-heading);
      text-wrap: balance;
    }
    p {
      margin: 0;
      color: var(--color-text-muted);
    }
  `,
})
export class ParcelNewsView {
  readonly parcel = input.required<Shipment>();

  protected readonly statuses = SHIPMENT_STATUSES;
  protected readonly way = WAY;
  protected readonly news = computed(() => parcelNews(this.parcel()));
  protected readonly day = computed(() => this.parcel().expectedAt ?? '');
  protected readonly isOnTheWay = computed(() =>
    WAY.includes(this.parcel().status),
  );
}
