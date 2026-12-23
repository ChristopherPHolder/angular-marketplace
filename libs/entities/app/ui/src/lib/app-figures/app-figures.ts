import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { App } from '@marketplace/entities/app/model';

/** The numbers of all apps together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-app-figures',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './app-figures.html',
  styleUrl: './app-figures.scss',
})
export class AppFigures {
  readonly apps = input.required<readonly App[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly price = computed(() =>
    this.figure(
      this.apps().map((one) => one.price?.amount),
      this.apps().find((one) => one.price)?.price?.currency,
    ),
  );
  protected readonly version = computed(() =>
    this.figure(
      this.apps().map((one) => one.version),
      undefined,
    ),
  );
  protected readonly installs = computed(() =>
    this.figure(
      this.apps().map((one) => one.installs),
      undefined,
    ),
  );
  protected readonly rating = computed(() =>
    this.figure(
      this.apps().map((one) => one.rating),
      undefined,
    ),
  );
  protected readonly reviews = computed(() =>
    this.figure(
      this.apps().map((one) => one.reviews),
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
