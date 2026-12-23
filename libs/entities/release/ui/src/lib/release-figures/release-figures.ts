import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Release } from '@marketplace/entities/release/model';

/** The numbers of all releases together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-release-figures',
  imports: [NumberPipe, TextPipe],
  templateUrl: './release-figures.html',
  styleUrl: './release-figures.scss',
})
export class ReleaseFigures {
  readonly releases = input.required<readonly Release[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly changes = computed(() =>
    this.figure(
      this.releases().map((one) => one.changes),
      undefined,
    ),
  );
  protected readonly rolledOut = computed(() =>
    this.figure(
      this.releases().map((one) => one.rolledOut),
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
