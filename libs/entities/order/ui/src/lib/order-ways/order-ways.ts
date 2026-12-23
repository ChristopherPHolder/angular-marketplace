import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Order } from '@marketplace/entities/order/model';

import { OrderBoard } from '../order-board/order-board';
import { OrderMonth } from '../order-month/order-month';
import { OrderTimeline } from '../order-timeline/order-timeline';
import { OrderComparison } from '../order-comparison/order-comparison';
import { OrderBreakdown } from '../order-breakdown/order-breakdown';
import { OrderFigures } from '../order-figures/order-figures';
import { OrderListSheet } from '../order-list-sheet/order-list-sheet';
import { OrderBulk } from '../order-bulk/order-bulk';

/** The orders of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-order-ways',
  imports: [
    OrderBoard,
    OrderBreakdown,
    OrderBulk,
    OrderComparison,
    OrderFigures,
    OrderListSheet,
    OrderMonth,
    OrderTimeline,
    TextPipe,
  ],
  templateUrl: './order-ways.html',
  styleUrl: './order-ways.scss',
})
export class OrderWays {
  readonly orders = input.required<readonly Order[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Order['status'];
  }>();

  protected readonly way = signal('list');
}
