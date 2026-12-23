import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Payment } from '@marketplace/entities/payment/model';

import { PaymentDetailPanel } from '../payment-detail-panel/payment-detail-panel';
import { PaymentPrintSheet } from '../payment-print-sheet/payment-print-sheet';
import { PaymentQuickEdit } from '../payment-quick-edit/payment-quick-edit';
import { PaymentActivity } from '../payment-activity/payment-activity';
import { PaymentFlow } from '../payment-flow/payment-flow';

/** More ways to look at one payment. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-payment-inspector',
  imports: [
    PaymentActivity,
    PaymentDetailPanel,
    PaymentFlow,
    PaymentPrintSheet,
    PaymentQuickEdit,
    TextPipe,
  ],
  templateUrl: './payment-inspector.html',
  styleUrl: './payment-inspector.scss',
})
export class PaymentInspector {
  readonly payment = input.required<Payment>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Payment>>();

  protected readonly way = signal('');
}
