import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Document } from '@marketplace/entities/document/model';

/** The numbers of all documents together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-document-figures',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './document-figures.html',
  styleUrl: './document-figures.scss',
})
export class DocumentFigures {
  readonly documents = input.required<readonly Document[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly version = computed(() =>
    this.figure(
      this.documents().map((one) => one.version),
      undefined,
    ),
  );
  protected readonly amount = computed(() =>
    this.figure(
      this.documents().map((one) => one.amount?.amount),
      this.documents().find((one) => one.amount)?.amount?.currency,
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
