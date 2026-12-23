import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Invoice } from '@marketplace/entities/invoice/model';

/** The numbers of all invoices together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-invoice-figures',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './invoice-figures.html',
  styleUrl: './invoice-figures.scss',
})
export class InvoiceFigures {
  readonly invoices = input.required<readonly Invoice[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly net = computed(() =>
    this.figure(
      this.invoices().map((one) => one.net?.amount),
      this.invoices().find((one) => one.net)?.net?.currency,
    ),
  );
  protected readonly tax = computed(() =>
    this.figure(
      this.invoices().map((one) => one.tax?.amount),
      this.invoices().find((one) => one.tax)?.tax?.currency,
    ),
  );
  protected readonly total = computed(() =>
    this.figure(
      this.invoices().map((one) => one.total?.amount),
      this.invoices().find((one) => one.total)?.total?.currency,
    ),
  );
  protected readonly taxRate = computed(() =>
    this.figure(
      this.invoices().map((one) => one.taxRate),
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
