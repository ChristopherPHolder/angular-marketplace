import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  TASK_ABOUT_KIND_OPTIONS,
  TASK_KIND_OPTIONS,
  TASK_PRIORITY_OPTIONS,
  Task,
} from '@marketplace/entities/task/model';

/** The few things about one task that change often, without its whole form. */
@Component({
  selector: 'entity-task-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './task-quick-edit.html',
  styleUrl: './task-quick-edit.scss',
})
export class TaskQuickEdit {
  readonly task = input.required<Task>();
  /** Only what was changed. */
  readonly saved = output<Partial<Task>>();

  private readonly start = computed(() => ({
    title: this.task().title ?? '',
    kind: this.task().kind ?? '',
    note: this.task().note ?? '',
    priority: this.task().priority ?? '',
    aboutKind: this.task().aboutKind ?? '',
    aboutId: this.task().aboutId ?? '',
    dueAt: (this.task().dueAt ?? '').slice(0, 10),
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly TASK_KIND_OPTIONS = TASK_KIND_OPTIONS;
  protected readonly TASK_PRIORITY_OPTIONS = TASK_PRIORITY_OPTIONS;
  protected readonly TASK_ABOUT_KIND_OPTIONS = TASK_ABOUT_KIND_OPTIONS;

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
      title: String(draft['title']),
      kind: draft['kind'] as Task['kind'],
      note: String(draft['note']),
      priority: draft['priority'] as Task['priority'],
      aboutKind: draft['aboutKind'] as Task['aboutKind'],
      aboutId: String(draft['aboutId']),
      dueAt: String(draft['dueAt']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
