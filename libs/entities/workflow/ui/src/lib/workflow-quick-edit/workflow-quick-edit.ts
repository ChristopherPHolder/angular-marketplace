import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  WORKFLOW_KIND_OPTIONS,
  WORKFLOW_TEAM_OPTIONS,
  Workflow,
} from '@marketplace/entities/workflow/model';

/** The few things about one workflow that change often, without its whole form. */
@Component({
  selector: 'entity-workflow-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './workflow-quick-edit.html',
  styleUrl: './workflow-quick-edit.scss',
})
export class WorkflowQuickEdit {
  readonly workflow = input.required<Workflow>();
  /** Only what was changed. */
  readonly saved = output<Partial<Workflow>>();

  private readonly start = computed(() => ({
    name: this.workflow().name ?? '',
    kind: this.workflow().kind ?? '',
    purpose: this.workflow().purpose ?? '',
    team: this.workflow().team ?? '',
    trigger: this.workflow().trigger ?? '',
    limitPerHour: this.workflow().limitPerHour ?? null,
    minutesSaved: this.workflow().minutesSaved ?? null,
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly WORKFLOW_KIND_OPTIONS = WORKFLOW_KIND_OPTIONS;
  protected readonly WORKFLOW_TEAM_OPTIONS = WORKFLOW_TEAM_OPTIONS;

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
      name: String(draft['name']),
      kind: draft['kind'] as Workflow['kind'],
      purpose: String(draft['purpose']),
      team: draft['team'] as Workflow['team'],
      trigger: String(draft['trigger']),
      limitPerHour: Number(draft['limitPerHour']),
      minutesSaved: Number(draft['minutesSaved']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
