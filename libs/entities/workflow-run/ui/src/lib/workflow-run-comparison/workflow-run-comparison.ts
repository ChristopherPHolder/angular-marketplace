import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { WorkflowRun } from '@marketplace/entities/workflow-run/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { WorkflowRunTitlePipe } from '../workflow-run-title-pipe';

/** Up to four runs next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-workflow-run-comparison',
  imports: [DatePipe, MarketLink, NumberPipe, TextPipe, WorkflowRunTitlePipe],
  templateUrl: './workflow-run-comparison.html',
  styleUrl: './workflow-run-comparison.scss',
})
export class WorkflowRunComparison {
  readonly workflowRuns = input.required<readonly WorkflowRun[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.workflowRuns()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.workflowRuns().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    version: [...this.compared()].sort(
      (a, b) => (b.version ?? 0) - (a.version ?? 0),
    )[0]?.id,
    depth: [...this.compared()].sort(
      (a, b) => (b.depth ?? 0) - (a.depth ?? 0),
    )[0]?.id,
  }));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof WorkflowRun): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
}
