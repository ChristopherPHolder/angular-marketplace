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
import { Address, addressTitle } from '@marketplace/entities/address/model';

import type { FormValueControl } from '@angular/forms/signals';
import { AddressLabel } from '../address-label/address-label';

/** Chooses one of several addresses by typing. A form control: its value is the id, or empty.
 * With `remote`, load others when `searched` says what was typed. */
@Component({
  selector: 'entity-address-picker',
  imports: [AddressLabel, Combobox, TextPipe],
  templateUrl: './address-picker.html',
  styleUrl: './address-picker.scss',
})
export class AddressPicker implements FormValueControl<string> {
  readonly addresses = input.required<readonly Address[]>();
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
    this.addresses().map((address) => ({
      value: address.id,
      label: addressTitle(address),
      hint: address.label,
    })),
  );
  protected readonly chosen = computed(() =>
    this.addresses().find(({ id }) => id === this.value()),
  );
}
