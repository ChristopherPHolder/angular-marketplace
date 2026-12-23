import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Supplier } from '@marketplace/entities/supplier/model';

/** The few things about one supplier that change often, without its whole form. */
@Component({
  selector: 'entity-supplier-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './supplier-quick-edit.html',
  styleUrl: './supplier-quick-edit.scss',
})
export class SupplierQuickEdit {
  readonly supplier = input.required<Supplier>();
  /** Only what was changed. */
  readonly saved = output<Partial<Supplier>>();

  private readonly start = computed(() => ({
    name: this.supplier().name ?? '',
    contactName: this.supplier().contactName ?? '',
    email: this.supplier().email ?? '',
    phone: this.supplier().phone ?? '',
    street: this.supplier().street ?? '',
    city: this.supplier().city ?? '',
    country: this.supplier().country ?? '',
    minimumOrder: this.supplier().minimumOrder?.amount ?? null,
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
      contactName: String(draft['contactName']),
      email: String(draft['email']),
      phone: String(draft['phone']),
      street: String(draft['street']),
      city: String(draft['city']),
      country: String(draft['country']),
      minimumOrder: {
        amount: Number(draft['minimumOrder']),
        currency: this.supplier().minimumOrder?.currency ?? 'EUR',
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
