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
import { Invoice, invoiceTitle } from '@marketplace/entities/invoice/model';

import type { FormValueControl } from '@angular/forms/signals';
import { InvoiceLabel } from '../invoice-label/invoice-label';

/** Chooses one of several invoices by typing. A form control: its value is the id, or empty.
 * With `remote`, load others when `searched` says what was typed. */
@Component({
  selector: 'entity-invoice-picker',
  imports: [Combobox, InvoiceLabel, TextPipe],
  templateUrl: './invoice-picker.html',
  styleUrl: './invoice-picker.scss',
})
export class InvoicePicker implements FormValueControl<string> {
  readonly invoices = input.required<readonly Invoice[]>();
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
    this.invoices().map((invoice) => ({
      value: invoice.id,
      label: invoiceTitle(invoice),
      hint: invoice.recipient,
    })),
  );
  protected readonly chosen = computed(() =>
    this.invoices().find(({ id }) => id === this.value()),
  );
}
