import {
  Component,
  booleanAttribute,
  computed,
  input,
  model,
  output,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Combobox } from '@marketplace/design-system/combobox';
import { Seller, sellerTitle } from '@marketplace/entities/seller/model';

import type { FormValueControl } from '@angular/forms/signals';
import { SellerLabel } from '../seller-label/seller-label';

/** Chooses one of several sellers by typing. A form control: its value is the id, or empty.
 * With `remote`, load others when `searched` says what was typed. */
@Component({
  selector: 'entity-seller-picker',
  imports: [Combobox, SellerLabel, TextPipe],
  templateUrl: './seller-picker.html',
  styleUrl: './seller-picker.scss',
})
export class SellerPicker implements FormValueControl<string> {
  readonly sellers = input.required<readonly Seller[]>();
  /** The id of the chosen one. */
  readonly value = model('');
  /** Names the field where there is no `ds-form-field` around it. */
  readonly label = input('');
  readonly remote = input(false, { transform: booleanAttribute });
  readonly loading = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly required = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly touch = output<void>();
  readonly searched = output<string>();

  protected readonly options = computed(() =>
    this.sellers().map((seller) => ({
      value: seller.id,
      label: sellerTitle(seller),
      hint: seller.city,
    })),
  );
  protected readonly chosen = computed(() =>
    this.sellers().find(({ id }) => id === this.value()),
  );
}
