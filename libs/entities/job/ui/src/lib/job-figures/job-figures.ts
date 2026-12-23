import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Job } from '@marketplace/entities/job/model';

/** The numbers of all jobs together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-job-figures',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './job-figures.html',
  styleUrl: './job-figures.scss',
})
export class JobFigures {
  readonly jobs = input.required<readonly Job[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly payFrom = computed(() =>
    this.figure(
      this.jobs().map((one) => one.payFrom?.amount),
      this.jobs().find((one) => one.payFrom)?.payFrom?.currency,
    ),
  );
  protected readonly payTo = computed(() =>
    this.figure(
      this.jobs().map((one) => one.payTo?.amount),
      this.jobs().find((one) => one.payTo)?.payTo?.currency,
    ),
  );
  protected readonly hours = computed(() =>
    this.figure(
      this.jobs().map((one) => one.hours),
      undefined,
    ),
  );
  protected readonly places = computed(() =>
    this.figure(
      this.jobs().map((one) => one.places),
      undefined,
    ),
  );
  protected readonly applicants = computed(() =>
    this.figure(
      this.jobs().map((one) => one.applicants),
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
