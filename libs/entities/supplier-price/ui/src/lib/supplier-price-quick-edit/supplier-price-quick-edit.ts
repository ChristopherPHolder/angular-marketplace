import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { SupplierPrice } from '@marketplace/entities/supplier-price/model';

/** The few things about one supplier price that change often, without its whole form. */
@Component({
  selector: 'entity-supplier-price-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './supplier-price-quick-edit.html',
  styleUrl: './supplier-price-quick-edit.scss',
})
export class SupplierPriceQuickEdit {
  readonly supplierPrice = input.required<SupplierPrice>();
  /** Only what was changed. */
  readonly saved = output<Partial<SupplierPrice>>();

  private readonly start = computed(() => ({
    supplierCode: this.supplierPrice().supplierCode ?? '',
    price: this.supplierPrice().price?.amount ?? null,
    minimumQuantity: this.supplierPrice().minimumQuantity ?? null,
    deliveryDays: this.supplierPrice().deliveryDays ?? null,
    preferred: this.supplierPrice().preferred ?? false,
    validUntil: (this.supplierPrice().validUntil ?? '').slice(0, 10),
    note: this.supplierPrice().note ?? '',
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
      supplierCode: String(draft['supplierCode']),
      price: {
        amount: Number(draft['price']),
        currency: this.supplierPrice().price?.currency ?? 'EUR',
      },
      minimumQuantity: Number(draft['minimumQuantity']),
      deliveryDays: Number(draft['deliveryDays']),
      preferred: Boolean(draft['preferred']),
      validUntil: String(draft['validUntil']),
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
