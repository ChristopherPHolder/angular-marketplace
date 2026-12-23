import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Webhook } from '@marketplace/entities/webhook/model';

/** The numbers of all webhooks together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-webhook-figures',
  imports: [NumberPipe, TextPipe],
  templateUrl: './webhook-figures.html',
  styleUrl: './webhook-figures.scss',
})
export class WebhookFigures {
  readonly webhooks = input.required<readonly Webhook[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly failuresInARow = computed(() =>
    this.figure(
      this.webhooks().map((one) => one.failuresInARow),
      undefined,
    ),
  );
  protected readonly successRate = computed(() =>
    this.figure(
      this.webhooks().map((one) => one.successRate),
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
