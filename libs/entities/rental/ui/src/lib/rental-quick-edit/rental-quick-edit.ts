import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Rental } from '@marketplace/entities/rental/model';

/** The few things about one rental that change often, without its whole form. */
@Component({
  selector: 'entity-rental-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './rental-quick-edit.html',
  styleUrl: './rental-quick-edit.scss',
})
export class RentalQuickEdit {
  readonly rental = input.required<Rental>();
  /** Only what was changed. */
  readonly saved = output<Partial<Rental>>();

  private readonly start = computed(() => ({
    from: (this.rental().from ?? '').slice(0, 10),
    until: (this.rental().until ?? '').slice(0, 10),
    price: this.rental().price?.amount ?? null,
    deposit: this.rental().deposit?.amount ?? null,
    returnedAt: (this.rental().returnedAt ?? '').slice(0, 10),
    damage: this.rental().damage ?? '',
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
      from: String(draft['from']),
      until: String(draft['until']),
      price: {
        amount: Number(draft['price']),
        currency: this.rental().price?.currency ?? 'EUR',
      },
      deposit: {
        amount: Number(draft['deposit']),
        currency: this.rental().deposit?.currency ?? 'EUR',
      },
      returnedAt: String(draft['returnedAt']),
      damage: String(draft['damage']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
