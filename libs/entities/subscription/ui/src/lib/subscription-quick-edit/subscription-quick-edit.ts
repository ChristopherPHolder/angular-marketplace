import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  SUBSCRIPTION_PERIOD_OPTIONS,
  Subscription,
} from '@marketplace/entities/subscription/model';

/** The few things about one subscription that change often, without its whole form. */
@Component({
  selector: 'entity-subscription-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './subscription-quick-edit.html',
  styleUrl: './subscription-quick-edit.scss',
})
export class SubscriptionQuickEdit {
  readonly subscription = input.required<Subscription>();
  /** Only what was changed. */
  readonly saved = output<Partial<Subscription>>();

  private readonly start = computed(() => ({
    price: this.subscription().price?.amount ?? null,
    period: this.subscription().period ?? '',
    quantity: this.subscription().quantity ?? null,
    nextAt: (this.subscription().nextAt ?? '').slice(0, 10),
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly SUBSCRIPTION_PERIOD_OPTIONS = SUBSCRIPTION_PERIOD_OPTIONS;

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
      price: {
        amount: Number(draft['price']),
        currency: this.subscription().price?.currency ?? 'EUR',
      },
      period: draft['period'] as Subscription['period'],
      quantity: Number(draft['quantity']),
      nextAt: String(draft['nextAt']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
