import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Consignment } from '@marketplace/entities/consignment/model';

/** The numbers of all consignments together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-consignment-figures',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './consignment-figures.html',
  styleUrl: './consignment-figures.scss',
})
export class ConsignmentFigures {
  readonly consignments = input.required<readonly Consignment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly estimate = computed(() =>
    this.figure(
      this.consignments().map((one) => one.estimate?.amount),
      this.consignments().find((one) => one.estimate)?.estimate?.currency,
    ),
  );
  protected readonly reserve = computed(() =>
    this.figure(
      this.consignments().map((one) => one.reserve?.amount),
      this.consignments().find((one) => one.reserve)?.reserve?.currency,
    ),
  );
  protected readonly commission = computed(() =>
    this.figure(
      this.consignments().map((one) => one.commission),
      undefined,
    ),
  );
  protected readonly pieces = computed(() =>
    this.figure(
      this.consignments().map((one) => one.pieces),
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
