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
import { Payment, paymentTitle } from '@marketplace/entities/payment/model';

import type { FormValueControl } from '@angular/forms/signals';
import { PaymentLabel } from '../payment-label/payment-label';

/** Chooses one of several payments by typing. A form control: its value is the id, or empty.
 * With `remote`, load others when `searched` says what was typed. */
@Component({
  selector: 'entity-payment-picker',
  imports: [Combobox, PaymentLabel, TextPipe],
  templateUrl: './payment-picker.html',
  styleUrl: './payment-picker.scss',
})
export class PaymentPicker implements FormValueControl<string> {
  readonly payments = input.required<readonly Payment[]>();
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
    this.payments().map((payment) => ({
      value: payment.id,
      label: paymentTitle(payment),
      hint: payment.methodText,
    })),
  );
  protected readonly chosen = computed(() =>
    this.payments().find(({ id }) => id === this.value()),
  );
}
