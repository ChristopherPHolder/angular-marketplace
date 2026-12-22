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
import { Price, priceTitle } from '@marketplace/entities/price/model';

import type { FormValueControl } from '@angular/forms/signals';
import { PriceLabel } from '../price-label/price-label';

/** Chooses one of several prices by typing. A form control: its value is the id, or empty.
 * With `remote`, load others when `searched` says what was typed. */
@Component({
  selector: 'entity-price-picker',
  imports: [Combobox, PriceLabel, TextPipe],
  templateUrl: './price-picker.html',
  styleUrl: './price-picker.scss',
})
export class PricePicker implements FormValueControl<string> {
  readonly prices = input.required<readonly Price[]>();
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
    this.prices().map((price) => ({
      value: price.id,
      label: priceTitle(price),
    })),
  );
  protected readonly chosen = computed(() =>
    this.prices().find(({ id }) => id === this.value()),
  );
}
