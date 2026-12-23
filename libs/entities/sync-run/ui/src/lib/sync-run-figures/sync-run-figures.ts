import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { SyncRun } from '@marketplace/entities/sync-run/model';

/** The numbers of all sync runs together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-sync-run-figures',
  imports: [NumberPipe, TextPipe],
  templateUrl: './sync-run-figures.html',
  styleUrl: './sync-run-figures.scss',
})
export class SyncRunFigures {
  readonly syncRuns = input.required<readonly SyncRun[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly read = computed(() =>
    this.figure(
      this.syncRuns().map((one) => one.read),
      undefined,
    ),
  );
  protected readonly changed = computed(() =>
    this.figure(
      this.syncRuns().map((one) => one.changed),
      undefined,
    ),
  );
  protected readonly failed = computed(() =>
    this.figure(
      this.syncRuns().map((one) => one.failed),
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
