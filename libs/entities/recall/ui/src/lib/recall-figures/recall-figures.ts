import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Recall } from '@marketplace/entities/recall/model';

/** The numbers of all recalls together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-recall-figures',
  imports: [NumberPipe, TextPipe],
  templateUrl: './recall-figures.html',
  styleUrl: './recall-figures.scss',
})
export class RecallFigures {
  readonly recalls = input.required<readonly Recall[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sold = computed(() =>
    this.figure(
      this.recalls().map((one) => one.sold),
      undefined,
    ),
  );
  protected readonly returned = computed(() =>
    this.figure(
      this.recalls().map((one) => one.returned),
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
