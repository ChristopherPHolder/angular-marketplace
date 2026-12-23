import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { InstalledApp } from '@marketplace/entities/installed-app/model';

/** The numbers of all installed apps together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-installed-app-figures',
  imports: [NumberPipe, TextPipe],
  templateUrl: './installed-app-figures.html',
  styleUrl: './installed-app-figures.scss',
})
export class InstalledAppFigures {
  readonly installedApps = input.required<readonly InstalledApp[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly version = computed(() =>
    this.figure(
      this.installedApps().map((one) => one.version),
      undefined,
    ),
  );
  protected readonly requests = computed(() =>
    this.figure(
      this.installedApps().map((one) => one.requests),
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
