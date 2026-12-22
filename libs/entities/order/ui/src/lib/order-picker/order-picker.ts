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
import { Order, orderTitle } from '@marketplace/entities/order/model';

import type { FormValueControl } from '@angular/forms/signals';
import { OrderLabel } from '../order-label/order-label';

/** Chooses one of several orders by typing. A form control: its value is the id, or empty.
 * With `remote`, load others when `searched` says what was typed. */
@Component({
  selector: 'entity-order-picker',
  imports: [Combobox, OrderLabel, TextPipe],
  templateUrl: './order-picker.html',
  styleUrl: './order-picker.scss',
})
export class OrderPicker implements FormValueControl<string> {
  readonly orders = input.required<readonly Order[]>();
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
    this.orders().map((order) => ({
      value: order.id,
      label: orderTitle(order),
      hint: order.sellerName,
    })),
  );
  protected readonly chosen = computed(() =>
    this.orders().find(({ id }) => id === this.value()),
  );
}
