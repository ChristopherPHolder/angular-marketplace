import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Partner } from '@marketplace/entities/partner/model';

/** The numbers of all partners together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-partner-figures',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './partner-figures.html',
  styleUrl: './partner-figures.scss',
})
export class PartnerFigures {
  readonly partners = input.required<readonly Partner[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly commission = computed(() =>
    this.figure(
      this.partners().map((one) => one.commission),
      undefined,
    ),
  );
  protected readonly orders = computed(() =>
    this.figure(
      this.partners().map((one) => one.orders),
      undefined,
    ),
  );
  protected readonly earned = computed(() =>
    this.figure(
      this.partners().map((one) => one.earned?.amount),
      this.partners().find((one) => one.earned)?.earned?.currency,
    ),
  );
  protected readonly paid = computed(() =>
    this.figure(
      this.partners().map((one) => one.paid?.amount),
      this.partners().find((one) => one.paid)?.paid?.currency,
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
