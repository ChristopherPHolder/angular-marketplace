import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Payment } from '@marketplace/entities/payment/model';

import { PaymentBoard } from '../payment-board/payment-board';
import { PaymentMonth } from '../payment-month/payment-month';
import { PaymentTimeline } from '../payment-timeline/payment-timeline';
import { PaymentComparison } from '../payment-comparison/payment-comparison';
import { PaymentBreakdown } from '../payment-breakdown/payment-breakdown';
import { PaymentFigures } from '../payment-figures/payment-figures';
import { PaymentListSheet } from '../payment-list-sheet/payment-list-sheet';
import { PaymentBulk } from '../payment-bulk/payment-bulk';

/** The payments of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-payment-ways',
  imports: [
    PaymentBoard,
    PaymentBreakdown,
    PaymentBulk,
    PaymentComparison,
    PaymentFigures,
    PaymentListSheet,
    PaymentMonth,
    PaymentTimeline,
    TextPipe,
  ],
  templateUrl: './payment-ways.html',
  styleUrl: './payment-ways.scss',
})
export class PaymentWays {
  readonly payments = input.required<readonly Payment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Payment['status'];
  }>();

  protected readonly way = signal('list');
}
