import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { LedgerEntry } from '@marketplace/entities/ledger-entry/model';

/** The numbers of all entries together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-ledger-entry-figures',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './ledger-entry-figures.html',
  styleUrl: './ledger-entry-figures.scss',
})
export class LedgerEntryFigures {
  readonly ledgerEntries = input.required<readonly LedgerEntry[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly amount = computed(() =>
    this.figure(
      this.ledgerEntries().map((one) => one.amount?.amount),
      this.ledgerEntries().find((one) => one.amount)?.amount?.currency,
    ),
  );
  protected readonly taxRate = computed(() =>
    this.figure(
      this.ledgerEntries().map((one) => one.taxRate),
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
