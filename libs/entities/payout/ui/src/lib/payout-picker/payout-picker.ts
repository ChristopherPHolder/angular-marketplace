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
import { Payout, payoutTitle } from '@marketplace/entities/payout/model';

import type { FormValueControl } from '@angular/forms/signals';
import { PayoutLabel } from '../payout-label/payout-label';

/** Chooses one of several payouts by typing. A form control: its value is the id, or empty.
 * With `remote`, load others when `searched` says what was typed. */
@Component({
  selector: 'entity-payout-picker',
  imports: [Combobox, PayoutLabel, TextPipe],
  templateUrl: './payout-picker.html',
  styleUrl: './payout-picker.scss',
})
export class PayoutPicker implements FormValueControl<string> {
  readonly payouts = input.required<readonly Payout[]>();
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
    this.payouts().map((payout) => ({
      value: payout.id,
      label: payoutTitle(payout),
      hint: payout.sellerName,
    })),
  );
  protected readonly chosen = computed(() =>
    this.payouts().find(({ id }) => id === this.value()),
  );
}
