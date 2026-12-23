import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  STOCK_MOVEMENT_KIND_OPTIONS,
  StockMovement,
} from '@marketplace/entities/stock-movement/model';

/** The few things about one stock movement that change often, without its whole form. */
@Component({
  selector: 'entity-stock-movement-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './stock-movement-quick-edit.html',
  styleUrl: './stock-movement-quick-edit.scss',
})
export class StockMovementQuickEdit {
  readonly stockMovement = input.required<StockMovement>();
  /** Only what was changed. */
  readonly saved = output<Partial<StockMovement>>();

  private readonly start = computed(() => ({
    kind: this.stockMovement().kind ?? '',
    quantity: this.stockMovement().quantity ?? null,
    reason: this.stockMovement().reason ?? '',
    movedAt: (this.stockMovement().movedAt ?? '').slice(0, 10),
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly STOCK_MOVEMENT_KIND_OPTIONS = STOCK_MOVEMENT_KIND_OPTIONS;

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
      kind: draft['kind'] as StockMovement['kind'],
      quantity: Number(draft['quantity']),
      reason: String(draft['reason']),
      movedAt: String(draft['movedAt']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
