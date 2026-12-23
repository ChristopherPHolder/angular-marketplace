import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Workflow } from '@marketplace/entities/workflow/model';

/** The numbers of all workflows together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-workflow-figures',
  imports: [NumberPipe, TextPipe],
  templateUrl: './workflow-figures.html',
  styleUrl: './workflow-figures.scss',
})
export class WorkflowFigures {
  readonly workflows = input.required<readonly Workflow[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly limitPerHour = computed(() =>
    this.figure(
      this.workflows().map((one) => one.limitPerHour),
      undefined,
    ),
  );
  protected readonly minutesSaved = computed(() =>
    this.figure(
      this.workflows().map((one) => one.minutesSaved),
      undefined,
    ),
  );
  protected readonly version = computed(() =>
    this.figure(
      this.workflows().map((one) => one.version),
      undefined,
    ),
  );
  protected readonly runs = computed(() =>
    this.figure(
      this.workflows().map((one) => one.runs),
      undefined,
    ),
  );
  protected readonly successRate = computed(() =>
    this.figure(
      this.workflows().map((one) => one.successRate),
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
      currency,
    };
  }
}
