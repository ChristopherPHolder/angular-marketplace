import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Shipment } from '@marketplace/entities/shipment/model';

/** The numbers of all deliveries together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-shipment-figures',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './shipment-figures.html',
  styleUrl: './shipment-figures.scss',
})
export class ShipmentFigures {
  readonly shipments = input.required<readonly Shipment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly weight = computed(() =>
    this.figure(
      this.shipments().map((one) => one.weight),
      undefined,
    ),
  );
  protected readonly parcels = computed(() =>
    this.figure(
      this.shipments().map((one) => one.parcels),
      undefined,
    ),
  );
  protected readonly cost = computed(() =>
    this.figure(
      this.shipments().map((one) => one.cost?.amount),
      this.shipments().find((one) => one.cost)?.cost?.currency,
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
