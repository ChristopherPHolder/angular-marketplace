import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Address } from '@marketplace/entities/address/model';

/** The few things about one address that change often, without its whole form. */
@Component({
  selector: 'entity-address-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './address-quick-edit.html',
  styleUrl: './address-quick-edit.scss',
})
export class AddressQuickEdit {
  readonly address = input.required<Address>();
  /** Only what was changed. */
  readonly saved = output<Partial<Address>>();

  private readonly start = computed(() => ({
    label: this.address().label ?? '',
    recipient: this.address().recipient ?? '',
    street: this.address().street ?? '',
    extra: this.address().extra ?? '',
    postalCode: this.address().postalCode ?? '',
    city: this.address().city ?? '',
    country: this.address().country ?? '',
    phone: this.address().phone ?? '',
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
      label: String(draft['label']),
      recipient: String(draft['recipient']),
      street: String(draft['street']),
      extra: String(draft['extra']),
      postalCode: String(draft['postalCode']),
      city: String(draft['city']),
      country: String(draft['country']),
      phone: String(draft['phone']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
