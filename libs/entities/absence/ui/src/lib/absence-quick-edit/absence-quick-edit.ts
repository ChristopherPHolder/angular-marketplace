import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  ABSENCE_KIND_OPTIONS,
  Absence,
} from '@marketplace/entities/absence/model';

/** The few things about one absence that change often, without its whole form. */
@Component({
  selector: 'entity-absence-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './absence-quick-edit.html',
  styleUrl: './absence-quick-edit.scss',
})
export class AbsenceQuickEdit {
  readonly absence = input.required<Absence>();
  /** Only what was changed. */
  readonly saved = output<Partial<Absence>>();

  private readonly start = computed(() => ({
    summary: this.absence().summary ?? '',
    kind: this.absence().kind ?? '',
    from: (this.absence().from ?? '').slice(0, 10),
    until: (this.absence().until ?? '').slice(0, 10),
    halfDay: this.absence().halfDay ?? false,
    note: this.absence().note ?? '',
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly ABSENCE_KIND_OPTIONS = ABSENCE_KIND_OPTIONS;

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
      summary: String(draft['summary']),
      kind: draft['kind'] as Absence['kind'],
      from: String(draft['from']),
      until: String(draft['until']),
      halfDay: Boolean(draft['halfDay']),
      note: String(draft['note']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
