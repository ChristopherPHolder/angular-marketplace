import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { PriceList } from '@marketplace/entities/price-list/model';

/** The few things about one price list that change often, without its whole form. */
@Component({
  selector: 'entity-price-list-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './price-list-quick-edit.html',
  styleUrl: './price-list-quick-edit.scss',
})
export class PriceListQuickEdit {
  readonly priceList = input.required<PriceList>();
  /** Only what was changed. */
  readonly saved = output<Partial<PriceList>>();

  private readonly start = computed(() => ({
    name: this.priceList().name ?? '',
    discount: this.priceList().discount ?? null,
    validFrom: (this.priceList().validFrom ?? '').slice(0, 10),
    validUntil: (this.priceList().validUntil ?? '').slice(0, 10),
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
      name: String(draft['name']),
      discount: Number(draft['discount']),
      validFrom: String(draft['validFrom']),
      validUntil: String(draft['validUntil']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
