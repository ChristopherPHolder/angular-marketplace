import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  ORDER_DELIVERY_MODE_OPTIONS,
  Order,
} from '@marketplace/entities/order/model';

/** The few things about one order that change often, without its whole form. */
@Component({
  selector: 'entity-order-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './order-quick-edit.html',
  styleUrl: './order-quick-edit.scss',
})
export class OrderQuickEdit {
  readonly order = input.required<Order>();
  /** Only what was changed. */
  readonly saved = output<Partial<Order>>();

  private readonly start = computed(() => ({
    deliveryMode: this.order().deliveryMode ?? '',
    note: this.order().note ?? '',
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly ORDER_DELIVERY_MODE_OPTIONS = ORDER_DELIVERY_MODE_OPTIONS;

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
      deliveryMode: draft['deliveryMode'] as Order['deliveryMode'],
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
