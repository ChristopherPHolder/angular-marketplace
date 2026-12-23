import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Lot } from '@marketplace/entities/lot/model';

/** The few things about one lot that change often, without its whole form. */
@Component({
  selector: 'entity-lot-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './lot-quick-edit.html',
  styleUrl: './lot-quick-edit.scss',
})
export class LotQuickEdit {
  readonly lot = input.required<Lot>();
  /** Only what was changed. */
  readonly saved = output<Partial<Lot>>();

  private readonly start = computed(() => ({
    number: this.lot().number ?? null,
    title: this.lot().title ?? '',
    description: this.lot().description ?? '',
    estimate: this.lot().estimate?.amount ?? null,
    startingPrice: this.lot().startingPrice?.amount ?? null,
    reserve: this.lot().reserve?.amount ?? null,
    closesAt: (this.lot().closesAt ?? '').slice(0, 10),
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
      number: Number(draft['number']),
      title: String(draft['title']),
      description: String(draft['description']),
      estimate: {
        amount: Number(draft['estimate']),
        currency: this.lot().estimate?.currency ?? 'EUR',
      },
      startingPrice: {
        amount: Number(draft['startingPrice']),
        currency: this.lot().startingPrice?.currency ?? 'EUR',
      },
      reserve: {
        amount: Number(draft['reserve']),
        currency: this.lot().reserve?.currency ?? 'EUR',
      },
      closesAt: String(draft['closesAt']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
