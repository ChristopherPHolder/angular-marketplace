import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Client } from '@marketplace/entities/client/model';

/** The numbers of all clients together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-client-figures',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './client-figures.html',
  styleUrl: './client-figures.scss',
})
export class ClientFigures {
  readonly clients = input.required<readonly Client[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly monthlyFee = computed(() =>
    this.figure(
      this.clients().map((one) => one.monthlyFee?.amount),
      this.clients().find((one) => one.monthlyFee)?.monthlyFee?.currency,
    ),
  );
  protected readonly markets = computed(() =>
    this.figure(
      this.clients().map((one) => one.markets),
      undefined,
    ),
  );
  protected readonly usage = computed(() =>
    this.figure(
      this.clients().map((one) => one.usage),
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
