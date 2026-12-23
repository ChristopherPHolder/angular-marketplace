import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Season } from '@marketplace/entities/season/model';

/** The few things about one season ticket that change often, without its whole form. */
@Component({
  selector: 'entity-season-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './season-quick-edit.html',
  styleUrl: './season-quick-edit.scss',
})
export class SeasonQuickEdit {
  readonly season = input.required<Season>();
  /** Only what was changed. */
  readonly saved = output<Partial<Season>>();

  private readonly start = computed(() => ({
    name: this.season().name ?? '',
    description: this.season().description ?? '',
    discount: this.season().discount ?? null,
    atMost: this.season().atMost ?? null,
    startsAt: (this.season().startsAt ?? '').slice(0, 10),
    endsAt: (this.season().endsAt ?? '').slice(0, 10),
    keepSeatUntil: (this.season().keepSeatUntil ?? '').slice(0, 10),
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
      description: String(draft['description']),
      discount: Number(draft['discount']),
      atMost: Number(draft['atMost']),
      startsAt: String(draft['startsAt']),
      endsAt: String(draft['endsAt']),
      keepSeatUntil: String(draft['keepSeatUntil']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
