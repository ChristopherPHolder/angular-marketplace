import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { StockItem } from '@marketplace/entities/stock-item/model';

/** The few things about one stock item that change often, without its whole form. */
@Component({
  selector: 'entity-stock-item-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './stock-item-quick-edit.html',
  styleUrl: './stock-item-quick-edit.scss',
})
export class StockItemQuickEdit {
  readonly stockItem = input.required<StockItem>();
  /** Only what was changed. */
  readonly saved = output<Partial<StockItem>>();

  private readonly start = computed(() => ({
    quantity: this.stockItem().quantity ?? null,
    reorderAt: this.stockItem().reorderAt ?? null,
    reorderTo: this.stockItem().reorderTo ?? null,
    unitCost: this.stockItem().unitCost?.amount ?? null,
    batch: this.stockItem().batch ?? '',
    bestBefore: (this.stockItem().bestBefore ?? '').slice(0, 10),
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
      quantity: Number(draft['quantity']),
      reorderAt: Number(draft['reorderAt']),
      reorderTo: Number(draft['reorderTo']),
      unitCost: {
        amount: Number(draft['unitCost']),
        currency: this.stockItem().unitCost?.currency ?? 'EUR',
      },
      batch: String(draft['batch']),
      bestBefore: String(draft['bestBefore']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
