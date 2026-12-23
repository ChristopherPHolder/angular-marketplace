import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { WorkflowRun } from '@marketplace/entities/workflow-run/model';

/** The numbers of all runs together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-workflow-run-figures',
  imports: [NumberPipe, TextPipe],
  templateUrl: './workflow-run-figures.html',
  styleUrl: './workflow-run-figures.scss',
})
export class WorkflowRunFigures {
  readonly workflowRuns = input.required<readonly WorkflowRun[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly version = computed(() =>
    this.figure(
      this.workflowRuns().map((one) => one.version),
      undefined,
    ),
  );
  protected readonly depth = computed(() =>
    this.figure(
      this.workflowRuns().map((one) => one.depth),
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
