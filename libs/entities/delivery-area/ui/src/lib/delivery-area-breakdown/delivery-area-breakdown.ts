import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  DELIVERY_AREA_STATUSES,
  DeliveryArea,
} from '@marketplace/entities/delivery-area/model';

/** How many delivery areas there are of each kind and what they add up to. */
@Component({
  selector: 'entity-delivery-area-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './delivery-area-breakdown.html',
  styleUrl: './delivery-area-breakdown.scss',
})
export class DeliveryAreaBreakdown {
  readonly deliveryAreas = input.required<readonly DeliveryArea[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      DELIVERY_AREA_STATUSES;
    const all = this.deliveryAreas();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.fee?.amount ?? 0), 0),
      };
    });
  });
  protected readonly currency = computed(
    () => this.deliveryAreas().find((one) => one.fee)?.fee?.currency ?? 'EUR',
  );
}
