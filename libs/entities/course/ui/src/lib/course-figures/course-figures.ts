import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Course } from '@marketplace/entities/course/model';

/** The numbers of all courses together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-course-figures',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './course-figures.html',
  styleUrl: './course-figures.scss',
})
export class CourseFigures {
  readonly courses = input.required<readonly Course[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly price = computed(() =>
    this.figure(
      this.courses().map((one) => one.price?.amount),
      this.courses().find((one) => one.price)?.price?.currency,
    ),
  );
  protected readonly rating = computed(() =>
    this.figure(
      this.courses().map((one) => one.rating),
      undefined,
    ),
  );
  protected readonly learners = computed(() =>
    this.figure(
      this.courses().map((one) => one.learners),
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
