import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  TIME_ENTRY_SOURCE_OPTIONS,
  TimeEntry,
} from '@marketplace/entities/time-entry/model';

/** The few things about one time entry that change often, without its whole form. */
@Component({
  selector: 'entity-time-entry-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './time-entry-quick-edit.html',
  styleUrl: './time-entry-quick-edit.scss',
})
export class TimeEntryQuickEdit {
  readonly timeEntry = input.required<TimeEntry>();
  /** Only what was changed. */
  readonly saved = output<Partial<TimeEntry>>();

  private readonly start = computed(() => ({
    work: this.timeEntry().work ?? '',
    startedAt: (this.timeEntry().startedAt ?? '').slice(0, 10),
    endedAt: (this.timeEntry().endedAt ?? '').slice(0, 10),
    breakMinutes: this.timeEntry().breakMinutes ?? null,
    source: this.timeEntry().source ?? '',
    note: this.timeEntry().note ?? '',
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly TIME_ENTRY_SOURCE_OPTIONS = TIME_ENTRY_SOURCE_OPTIONS;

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
      startedAt: String(draft['startedAt']),
      endedAt: String(draft['endedAt']),
      breakMinutes: Number(draft['breakMinutes']),
      source: draft['source'] as TimeEntry['source'],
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
