import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Cover } from '@marketplace/entities/cover/model';

/** The few things about one cover that change often, without its whole form. */
@Component({
  selector: 'entity-cover-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './cover-quick-edit.html',
  styleUrl: './cover-quick-edit.scss',
})
export class CoverQuickEdit {
  readonly cover = input.required<Cover>();
  /** Only what was changed. */
  readonly saved = output<Partial<Cover>>();

  private readonly start = computed(() => ({
    product: this.cover().product ?? '',
    premium: this.cover().premium?.amount ?? null,
    insured: this.cover().insured?.amount ?? null,
    excess: this.cover().excess?.amount ?? null,
    startsAt: (this.cover().startsAt ?? '').slice(0, 10),
    endsAt: (this.cover().endsAt ?? '').slice(0, 10),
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
      product: String(draft['product']),
      premium: {
        amount: Number(draft['premium']),
        currency: this.cover().premium?.currency ?? 'EUR',
      },
      insured: {
        amount: Number(draft['insured']),
        currency: this.cover().insured?.currency ?? 'EUR',
      },
      excess: {
        amount: Number(draft['excess']),
        currency: this.cover().excess?.currency ?? 'EUR',
      },
      startsAt: String(draft['startsAt']),
      endsAt: String(draft['endsAt']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
