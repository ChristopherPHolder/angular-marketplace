import { Component, inject } from '@angular/core';
import { FormValues } from '@marketplace/core/forms/util';
import { WidgetForm } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { VouchersStore } from '@marketplace/purchase/vouchers/data-access';
import {
  VoucherFieldOptions,
  readVoucherFieldOptions,
} from '../voucher-field-options';
import { VOUCHER_FIELD_QUESTIONS } from '../voucher-field-questions';

/** A code that makes something cheaper. */
@Component({
  selector: 'purchase-voucher-field-widget',
  imports: [WidgetForm],
  template: `
    <core-widget-form
      [options]="options"
      [questions]="questions"
      [send]="send"
      [hasHeading]="!label"
    />
  `,
})
export class VoucherFieldWidget {
  private readonly widget = injectWidget<VoucherFieldOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(VouchersStore);
  protected readonly options = readVoucherFieldOptions(this.widget.options);

  protected readonly send = (answers: FormValues) =>
    this.store.send('voucher-field', answers);
  protected readonly questions = VOUCHER_FIELD_QUESTIONS;
}
