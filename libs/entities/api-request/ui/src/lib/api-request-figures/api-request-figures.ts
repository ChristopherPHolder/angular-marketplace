import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { ApiRequest } from '@marketplace/entities/api-request/model';

/** The numbers of all requests together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-api-request-figures',
  imports: [NumberPipe, TextPipe],
  templateUrl: './api-request-figures.html',
  styleUrl: './api-request-figures.scss',
})
export class ApiRequestFigures {
  readonly apiRequests = input.required<readonly ApiRequest[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly statusCode = computed(() =>
    this.figure(
      this.apiRequests().map((one) => one.statusCode),
      undefined,
    ),
  );
  protected readonly milliseconds = computed(() =>
    this.figure(
      this.apiRequests().map((one) => one.milliseconds),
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
