import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Project } from '@marketplace/entities/project/model';

/** The few things about one project that change often, without its whole form. */
@Component({
  selector: 'entity-project-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './project-quick-edit.html',
  styleUrl: './project-quick-edit.scss',
})
export class ProjectQuickEdit {
  readonly project = input.required<Project>();
  /** Only what was changed. */
  readonly saved = output<Partial<Project>>();

  private readonly start = computed(() => ({
    name: this.project().name ?? '',
    summary: this.project().summary ?? '',
    budget: this.project().budget?.amount ?? null,
    spent: this.project().spent?.amount ?? null,
    progress: this.project().progress ?? null,
    startsAt: (this.project().startsAt ?? '').slice(0, 10),
    dueAt: (this.project().dueAt ?? '').slice(0, 10),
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
      name: String(draft['name']),
      summary: String(draft['summary']),
      budget: {
        amount: Number(draft['budget']),
        currency: this.project().budget?.currency ?? 'EUR',
      },
      spent: {
        amount: Number(draft['spent']),
        currency: this.project().spent?.currency ?? 'EUR',
      },
      progress: Number(draft['progress']),
      startsAt: String(draft['startsAt']),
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
