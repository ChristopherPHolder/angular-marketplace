import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Vehicle } from '@marketplace/entities/vehicle/model';

/** The numbers of all vehicles together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-vehicle-figures',
  imports: [NumberPipe, TextPipe],
  templateUrl: './vehicle-figures.html',
  styleUrl: './vehicle-figures.scss',
})
export class VehicleFigures {
  readonly vehicles = input.required<readonly Vehicle[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly payload = computed(() =>
    this.figure(
      this.vehicles().map((one) => one.payload),
      undefined,
    ),
  );
  protected readonly kilometres = computed(() =>
    this.figure(
      this.vehicles().map((one) => one.kilometres),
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
      currency,
    };
  }
}
