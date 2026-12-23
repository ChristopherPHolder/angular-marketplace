import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Offer } from '@marketplace/entities/offer/model';

/** The few things about one offer that change often, without its whole form. */
@Component({
  selector: 'entity-offer-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './offer-quick-edit.html',
  styleUrl: './offer-quick-edit.scss',
})
export class OfferQuickEdit {
  readonly offer = input.required<Offer>();
  /** Only what was changed. */
  readonly saved = output<Partial<Offer>>();

  private readonly start = computed(() => ({
    amount: this.offer().amount?.amount ?? null,
    counterAmount: this.offer().counterAmount?.amount ?? null,
    message: this.offer().message ?? '',
    expiresAt: (this.offer().expiresAt ?? '').slice(0, 10),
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
        currency: this.offer().amount?.currency ?? 'EUR',
      },
      counterAmount: {
        amount: Number(draft['counterAmount']),
        currency: this.offer().counterAmount?.currency ?? 'EUR',
      },
      message: String(draft['message']),
      expiresAt: String(draft['expiresAt']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
