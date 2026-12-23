import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { SHIFT_TEAM_OPTIONS, Shift } from '@marketplace/entities/shift/model';

/** The few things about one shift that change often, without its whole form. */
@Component({
  selector: 'entity-shift-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './shift-quick-edit.html',
  styleUrl: './shift-quick-edit.scss',
})
export class ShiftQuickEdit {
  readonly shift = input.required<Shift>();
  /** Only what was changed. */
  readonly saved = output<Partial<Shift>>();

  private readonly start = computed(() => ({
    work: this.shift().work ?? '',
    team: this.shift().team ?? '',
    startsAt: (this.shift().startsAt ?? '').slice(0, 10),
    endsAt: (this.shift().endsAt ?? '').slice(0, 10),
    breakMinutes: this.shift().breakMinutes ?? null,
    note: this.shift().note ?? '',
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly SHIFT_TEAM_OPTIONS = SHIFT_TEAM_OPTIONS;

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
      work: String(draft['work']),
      team: draft['team'] as Shift['team'],
      startsAt: String(draft['startsAt']),
      endsAt: String(draft['endsAt']),
      breakMinutes: Number(draft['breakMinutes']),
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
