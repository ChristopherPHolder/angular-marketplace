import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Requisition } from '@marketplace/entities/requisition/model';

/** The numbers of all requisitions together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-requisition-figures',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './requisition-figures.html',
  styleUrl: './requisition-figures.scss',
})
export class RequisitionFigures {
  readonly requisitions = input.required<readonly Requisition[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly quantity = computed(() =>
    this.figure(
      this.requisitions().map((one) => one.quantity),
      undefined,
    ),
  );
  protected readonly unitPrice = computed(() =>
    this.figure(
      this.requisitions().map((one) => one.unitPrice?.amount),
      this.requisitions().find((one) => one.unitPrice)?.unitPrice?.currency,
    ),
  );
  protected readonly total = computed(() =>
    this.figure(
      this.requisitions().map((one) => one.total?.amount),
      this.requisitions().find((one) => one.total)?.total?.currency,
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
