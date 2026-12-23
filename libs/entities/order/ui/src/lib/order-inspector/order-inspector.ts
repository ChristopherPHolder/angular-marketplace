import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Order } from '@marketplace/entities/order/model';

import { OrderDetailPanel } from '../order-detail-panel/order-detail-panel';
import { OrderPrintSheet } from '../order-print-sheet/order-print-sheet';
import { OrderQuickEdit } from '../order-quick-edit/order-quick-edit';
import { OrderActivity } from '../order-activity/order-activity';
import { OrderFlow } from '../order-flow/order-flow';

/** More ways to look at one order. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-order-inspector',
  imports: [
    OrderActivity,
    OrderDetailPanel,
    OrderFlow,
    OrderPrintSheet,
    OrderQuickEdit,
    TextPipe,
  ],
  templateUrl: './order-inspector.html',
  styleUrl: './order-inspector.scss',
})
export class OrderInspector {
  readonly order = input.required<Order>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Order>>();

  protected readonly way = signal('');
}
