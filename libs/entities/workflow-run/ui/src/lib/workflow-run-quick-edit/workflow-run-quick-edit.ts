import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { WorkflowRun } from '@marketplace/entities/workflow-run/model';

/** The few things about one run that change often, without its whole form. */
@Component({
  selector: 'entity-workflow-run-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './workflow-run-quick-edit.html',
  styleUrl: './workflow-run-quick-edit.scss',
})
export class WorkflowRunQuickEdit {
  readonly workflowRun = input.required<WorkflowRun>();
  /** Only what was changed. */
  readonly saved = output<Partial<WorkflowRun>>();

  private readonly start = computed(() => ({
    startedBy: this.workflowRun().startedBy ?? '',
    aboutKind: this.workflowRun().aboutKind ?? '',
    aboutId: this.workflowRun().aboutId ?? '',
    isTest: this.workflowRun().isTest ?? false,
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });

  protected set(field: string, value: unknown): void {
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }

  protected reset(): void {
    this.draft.set({ ...this.start() });
  }

  protected save(event: Event): void {
    event.preventDefault();
    const draft = this.draft();
    const all = {
      startedBy: String(draft['startedBy']),
      aboutKind: String(draft['aboutKind']),
      aboutId: String(draft['aboutId']),
      isTest: Boolean(draft['isTest']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
