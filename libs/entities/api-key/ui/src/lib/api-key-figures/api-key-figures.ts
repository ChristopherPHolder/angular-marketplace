import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { ApiKey } from '@marketplace/entities/api-key/model';

/** The numbers of all aPI keys together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-api-key-figures',
  imports: [NumberPipe, TextPipe],
  templateUrl: './api-key-figures.html',
  styleUrl: './api-key-figures.scss',
})
export class ApiKeyFigures {
  readonly apiKeys = input.required<readonly ApiKey[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly requestsPerMinute = computed(() =>
    this.figure(
      this.apiKeys().map((one) => one.requestsPerMinute),
      undefined,
    ),
  );
  protected readonly requests = computed(() =>
    this.figure(
      this.apiKeys().map((one) => one.requests),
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
