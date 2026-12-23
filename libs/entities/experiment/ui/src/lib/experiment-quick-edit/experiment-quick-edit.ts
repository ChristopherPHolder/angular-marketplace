import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Experiment } from '@marketplace/entities/experiment/model';

/** The few things about one experiment that change often, without its whole form. */
@Component({
  selector: 'entity-experiment-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './experiment-quick-edit.html',
  styleUrl: './experiment-quick-edit.scss',
})
export class ExperimentQuickEdit {
  readonly experiment = input.required<Experiment>();
  /** Only what was changed. */
  readonly saved = output<Partial<Experiment>>();

  private readonly start = computed(() => ({
    name: this.experiment().name ?? '',
    hypothesis: this.experiment().hypothesis ?? '',
    measure: this.experiment().measure ?? '',
    share: this.experiment().share ?? null,
    startedAt: (this.experiment().startedAt ?? '').slice(0, 10),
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
      hypothesis: String(draft['hypothesis']),
      measure: String(draft['measure']),
      share: Number(draft['share']),
      startedAt: String(draft['startedAt']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
