import {
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { NumberInput } from '@marketplace/design-system/number-input';
import { Listing } from '@marketplace/entities/listing/model';
import { InventoryStore } from '@marketplace/selling/inventory/data-access';

/** The two things sellers change most, without leaving the list. */
@Component({
  selector: 'selling-quick-edit',
  imports: [Alert, Button, FormField, NumberInput, TextPipe],
  templateUrl: './quick-edit.html',
  styleUrl: './quick-edit.scss',
})
export class QuickEdit {
  private readonly store = inject(InventoryStore);

  readonly listing = input.required<Listing>();
  readonly closed = output<void>();

  protected readonly price = linkedSignal<number | null>(
    () => this.listing().price.amount,
  );
  protected readonly quantity = linkedSignal<number | null>(
    () => this.listing().quantity,
  );
  /** Bids are for the price that was there. */
  protected readonly isPriceFixed = computed(() => this.listing().bids > 0);
  protected readonly isFine = computed(
    () => (this.price() ?? 0) > 0 && this.quantity() !== null,
  );
  protected readonly saving = new Attempt();

  protected async save(event: Event): Promise<void> {
    event.preventDefault();
    const { id, price } = this.listing();
    const amount = this.price();
    const quantity = this.quantity();
    if (!amount || amount <= 0 || quantity === null) return;
    const isSaved = await this.saving.run(() =>
      this.store.change(id, { price: { ...price, amount }, quantity }),
    );
    if (isSaved) this.closed.emit();
  }
}
