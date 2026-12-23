import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Goal } from '@marketplace/entities/goal/model';

/** The few things about one goal that change often, without its whole form. */
@Component({
  selector: 'entity-goal-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './goal-quick-edit.html',
  styleUrl: './goal-quick-edit.scss',
})
export class GoalQuickEdit {
  readonly goal = input.required<Goal>();
  /** Only what was changed. */
  readonly saved = output<Partial<Goal>>();

  private readonly start = computed(() => ({
    title: this.goal().title ?? '',
    measure: this.goal().measure ?? '',
    target: this.goal().target ?? null,
    current: this.goal().current ?? null,
    dueAt: (this.goal().dueAt ?? '').slice(0, 10),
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
      title: String(draft['title']),
      measure: String(draft['measure']),
      target: Number(draft['target']),
      current: Number(draft['current']),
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
