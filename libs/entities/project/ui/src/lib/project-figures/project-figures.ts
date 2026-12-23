import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Project } from '@marketplace/entities/project/model';

/** The numbers of all projects together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-project-figures',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './project-figures.html',
  styleUrl: './project-figures.scss',
})
export class ProjectFigures {
  readonly projects = input.required<readonly Project[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly budget = computed(() =>
    this.figure(
      this.projects().map((one) => one.budget?.amount),
      this.projects().find((one) => one.budget)?.budget?.currency,
    ),
  );
  protected readonly spent = computed(() =>
    this.figure(
      this.projects().map((one) => one.spent?.amount),
      this.projects().find((one) => one.spent)?.spent?.currency,
    ),
  );
  protected readonly progress = computed(() =>
    this.figure(
      this.projects().map((one) => one.progress),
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
