import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { DeliveryArea } from '@marketplace/entities/delivery-area/model';

/** The numbers of all delivery areas together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-delivery-area-figures',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './delivery-area-figures.html',
  styleUrl: './delivery-area-figures.scss',
})
export class DeliveryAreaFigures {
  readonly deliveryAreas = input.required<readonly DeliveryArea[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly fee = computed(() =>
    this.figure(
      this.deliveryAreas().map((one) => one.fee?.amount),
      this.deliveryAreas().find((one) => one.fee)?.fee?.currency,
    ),
  );
  protected readonly freeFrom = computed(() =>
    this.figure(
      this.deliveryAreas().map((one) => one.freeFrom?.amount),
      this.deliveryAreas().find((one) => one.freeFrom)?.freeFrom?.currency,
    ),
  );
  protected readonly leadDays = computed(() =>
    this.figure(
      this.deliveryAreas().map((one) => one.leadDays),
      undefined,
    ),
  );

  private figure(
    values: readonly (number | undefined)[],
    currency: string | undefined,
  ) {
    const known = values
      .filter((value) => value !== undefined)
      .sort((a, b) => a - b);
    if (!known.length) return undefined;
    return {
      lowest: known[0],
      highest: known[known.length - 1],
      middle: known[Math.floor(known.length / 2)],
      sum: known.reduce((total, value) => total + value, 0),
      currency: currency ?? 'EUR',
    };
  }
}
