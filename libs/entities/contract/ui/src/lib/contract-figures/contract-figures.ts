import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Contract } from '@marketplace/entities/contract/model';

/** The numbers of all contracts together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-contract-figures',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './contract-figures.html',
  styleUrl: './contract-figures.scss',
})
export class ContractFigures {
  readonly contracts = input.required<readonly Contract[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly value = computed(() =>
    this.figure(
      this.contracts().map((one) => one.value?.amount),
      this.contracts().find((one) => one.value)?.value?.currency,
    ),
  );
  protected readonly noticeDays = computed(() =>
    this.figure(
      this.contracts().map((one) => one.noticeDays),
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
