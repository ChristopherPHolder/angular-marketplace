import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  WORKFLOW_KIND_OPTIONS,
  WORKFLOW_TEAM_OPTIONS,
  Workflow,
} from '@marketplace/entities/workflow/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { WorkflowTitlePipe } from '../workflow-title-pipe';

/** Up to four workflows next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-workflow-comparison',
  imports: [DatePipe, MarketLink, NumberPipe, TextPipe, WorkflowTitlePipe],
  templateUrl: './workflow-comparison.html',
  styleUrl: './workflow-comparison.scss',
})
export class WorkflowComparison {
  readonly workflows = input.required<readonly Workflow[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.workflows()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.workflows().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    limitPerHour: [...this.compared()].sort(
      (a, b) => (b.limitPerHour ?? 0) - (a.limitPerHour ?? 0),
    )[0]?.id,
    minutesSaved: [...this.compared()].sort(
      (a, b) => (b.minutesSaved ?? 0) - (a.minutesSaved ?? 0),
    )[0]?.id,
    version: [...this.compared()].sort(
      (a, b) => (b.version ?? 0) - (a.version ?? 0),
    )[0]?.id,
    runs: [...this.compared()].sort((a, b) => (b.runs ?? 0) - (a.runs ?? 0))[0]
      ?.id,
    successRate: [...this.compared()].sort(
      (a, b) => (b.successRate ?? 0) - (a.successRate ?? 0),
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

  protected differs(field: keyof Workflow): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly WORKFLOW_KIND_OPTIONS = WORKFLOW_KIND_OPTIONS;
  protected readonly WORKFLOW_TEAM_OPTIONS = WORKFLOW_TEAM_OPTIONS;
}
