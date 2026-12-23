import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { DataTable, TableCell } from '@marketplace/core/tables/ui';
import { TableColumn } from '@marketplace/core/tables/util';
import { PaymentLabel } from '@marketplace/entities/payment/ui';
import { ScoredPayment } from '@marketplace/operations/fraud/util';

const COLUMNS: readonly TableColumn<ScoredPayment>[] = [
  {
    key: 'payment',
    label: 'Payment',
    value: ({ payment }) => payment.reference,
  },
  { key: 'when', label: 'When', value: ({ payment }) => payment.createdAt },
  {
    key: 'amount',
    label: 'Amount',
    value: ({ payment }) => payment.amount.amount,
    align: 'end',
  },
  { key: 'status', label: 'Status', value: ({ payment }) => payment.status },
  { key: 'score', label: 'Risk', value: ({ score }) => score, align: 'end' },
];

/** What somebody paid, and what our rules said about each of them. */
@Component({
  selector: 'operations-scored-payments',
  imports: [DataTable, DatePipe, MoneyPipe, PaymentLabel, TableCell, TextPipe],
  template: `<core-data-table
    [label]="'Their payments' | text"
    [columns]="columns"
    [rows]="payments()"
    [id]="idOf"
  >
    <ng-template coreTableCell="payment" [coreTableCellOf]="payments()" let-one>
      <span class="payment">
        <span>{{ one.payment.reference }}</span>
        <small>{{ one.payment.methodText }}</small>
      </span>
    </ng-template>
    <ng-template coreTableCell="when" [coreTableCellOf]="payments()" let-one>{{
      one.payment.createdAt | date
    }}</ng-template>
    <ng-template
      coreTableCell="amount"
      [coreTableCellOf]="payments()"
      let-one
      >{{ one.payment.amount | money }}</ng-template
    >
    <ng-template coreTableCell="status" [coreTableCellOf]="payments()" let-one
      ><entity-payment-label [payment]="one.payment"
    /></ng-template>
  </core-data-table>`,
  styles: `
    .payment {
      display: grid;
    }
    small {
      color: var(--color-text-muted);
    }
  `,
})
export class ScoredPayments {
  /** The newest first. */
  readonly payments = input.required<readonly ScoredPayment[]>();
  protected readonly columns = COLUMNS;
  protected readonly idOf = ({ payment }: ScoredPayment): string => payment.id;
}
