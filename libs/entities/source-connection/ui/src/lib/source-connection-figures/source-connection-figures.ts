import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { SourceConnection } from '@marketplace/entities/source-connection/model';

/** The numbers of all connected sources together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-source-connection-figures',
  imports: [NumberPipe, TextPipe],
  templateUrl: './source-connection-figures.html',
  styleUrl: './source-connection-figures.scss',
})
export class SourceConnectionFigures {
  readonly sourceConnections = input.required<readonly SourceConnection[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly items = computed(() =>
    this.figure(
      this.sourceConnections().map((one) => one.items),
      undefined,
    ),
  );
  protected readonly successRate = computed(() =>
    this.figure(
      this.sourceConnections().map((one) => one.successRate),
      undefined,
    ),
  );
  protected readonly milliseconds = computed(() =>
    this.figure(
      this.sourceConnections().map((one) => one.milliseconds),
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
