import { Component, computed, input } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Asset } from '@marketplace/entities/asset/model';

/** The numbers of all things to lend together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-asset-figures',
  imports: [MoneyPipe, TextPipe],
  templateUrl: './asset-figures.html',
  styleUrl: './asset-figures.scss',
})
export class AssetFigures {
  readonly assets = input.required<readonly Asset[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly dayRate = computed(() =>
    this.figure(
      this.assets().map((one) => one.dayRate?.amount),
      this.assets().find((one) => one.dayRate)?.dayRate?.currency,
    ),
  );
  protected readonly deposit = computed(() =>
    this.figure(
      this.assets().map((one) => one.deposit?.amount),
      this.assets().find((one) => one.deposit)?.deposit?.currency,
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
