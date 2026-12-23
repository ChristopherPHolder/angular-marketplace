import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { PurchaseOrder } from '@marketplace/entities/purchase-order/model';

/** The few things about one purchase order that change often, without its whole form. */
@Component({
  selector: 'entity-purchase-order-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './purchase-order-quick-edit.html',
  styleUrl: './purchase-order-quick-edit.scss',
})
export class PurchaseOrderQuickEdit {
  readonly purchaseOrder = input.required<PurchaseOrder>();
  /** Only what was changed. */
  readonly saved = output<Partial<PurchaseOrder>>();

  private readonly start = computed(() => ({
    note: this.purchaseOrder().note ?? '',
    answer: this.purchaseOrder().answer ?? '',
    expectedAt: (this.purchaseOrder().expectedAt ?? '').slice(0, 10),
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
      note: String(draft['note']),
      answer: String(draft['answer']),
      expectedAt: String(draft['expectedAt']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
