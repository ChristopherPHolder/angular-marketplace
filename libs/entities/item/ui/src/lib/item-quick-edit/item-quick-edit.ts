import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { ITEM_KIND_OPTIONS, Item } from '@marketplace/entities/item/model';

/** The few things about one item that change often, without its whole form. */
@Component({
  selector: 'entity-item-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './item-quick-edit.html',
  styleUrl: './item-quick-edit.scss',
})
export class ItemQuickEdit {
  readonly item = input.required<Item>();
  /** Only what was changed. */
  readonly saved = output<Partial<Item>>();

  private readonly start = computed(() => ({
    name: this.item().name ?? '',
    number: this.item().number ?? '',
    barcode: this.item().barcode ?? '',
    kind: this.item().kind ?? '',
    brand: this.item().brand ?? '',
    description: this.item().description ?? '',
    price: this.item().price?.amount ?? null,
    weight: this.item().weight ?? null,
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly ITEM_KIND_OPTIONS = ITEM_KIND_OPTIONS;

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
      number: String(draft['number']),
      barcode: String(draft['barcode']),
      kind: draft['kind'] as Item['kind'],
      brand: String(draft['brand']),
      description: String(draft['description']),
      price: {
        amount: Number(draft['price']),
        currency: this.item().price?.currency ?? 'EUR',
      },
      weight: Number(draft['weight']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
