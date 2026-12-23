import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Till } from '@marketplace/entities/till/model';

/** The few things about one till that change often, without its whole form. */
@Component({
  selector: 'entity-till-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './till-quick-edit.html',
  styleUrl: './till-quick-edit.scss',
})
export class TillQuickEdit {
  readonly till = input.required<Till>();
  /** Only what was changed. */
  readonly saved = output<Partial<Till>>();

  private readonly start = computed(() => ({
    name: this.till().name ?? '',
    float: this.till().float?.amount ?? null,
    expected: this.till().expected?.amount ?? null,
    counted: this.till().counted?.amount ?? null,
    openedAt: (this.till().openedAt ?? '').slice(0, 10),
    note: this.till().note ?? '',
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
      float: {
        amount: Number(draft['float']),
        currency: this.till().float?.currency ?? 'EUR',
      },
      expected: {
        amount: Number(draft['expected']),
        currency: this.till().expected?.currency ?? 'EUR',
      },
      counted: {
        amount: Number(draft['counted']),
        currency: this.till().counted?.currency ?? 'EUR',
      },
      openedAt: String(draft['openedAt']),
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
