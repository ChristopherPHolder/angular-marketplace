import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Bid } from '@marketplace/entities/bid/model';

/** The few things about one bid that change often, without its whole form. */
@Component({
  selector: 'entity-bid-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './bid-quick-edit.html',
  styleUrl: './bid-quick-edit.scss',
})
export class BidQuickEdit {
  readonly bid = input.required<Bid>();
  /** Only what was changed. */
  readonly saved = output<Partial<Bid>>();

  private readonly start = computed(() => ({
    amount: this.bid().amount?.amount ?? null,
    maximum: this.bid().maximum?.amount ?? null,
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
      amount: {
        amount: Number(draft['amount']),
        currency: this.bid().amount?.currency ?? 'EUR',
      },
      maximum: {
        amount: Number(draft['maximum']),
        currency: this.bid().maximum?.currency ?? 'EUR',
      },
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
