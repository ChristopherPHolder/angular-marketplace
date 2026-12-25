import { Component, booleanAttribute, input, model } from '@angular/core';
import { KindLabel } from '@marketplace/core/kinds/ui';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { DataTable, TableCell } from '@marketplace/core/tables/ui';
import {
  NOTHING_SELECTED,
  Selection,
  TableColumn,
} from '@marketplace/core/tables/util';
import { Image } from '@marketplace/design-system/image';
import { Link } from '@marketplace/design-system/link';
import { Order, ORDER_KIND } from '@marketplace/entities/order/model';
import { Due } from '@marketplace/selling/parts/ui';
import { sendBy } from '@marketplace/selling/sales/util';

const COLUMNS: readonly TableColumn<Order>[] = [
  { key: 'number', label: 'Order', value: ORDER_KIND.titleOf },
  { key: 'things', label: 'Items', value: ({ lines }) => lines.length },
  { key: 'status', label: 'Status', value: ({ status }) => status },
  { key: 'due', label: 'Send by', value: sendBy },
  {
    key: 'total',
    label: 'Total',
    value: ({ total }) => total.amount,
    align: 'end',
  },
];

/** What was sold, to whom, and until when it has to leave. */
@Component({
  selector: 'selling-sales-table',
  imports: [
    DataTable,
    DatePipe,
    Due,
    Image,
    KindLabel,
    Link,
    MarketLink,
    MoneyPipe,
    TableCell,
    TextPipe,
  ],
  template: `<core-data-table
    [label]="'Sales' | text"
    [columns]="columns"
    [rows]="orders()"
    [id]="idOf"
    [rowLabel]="nameOf"
    [selectable]="selectable()"
    [(selected)]="chosen"
  >
    <ng-template coreTableCell="number" [coreTableCellOf]="orders()" let-order>
      <a dsLink [coreMarketLink]="'selling/sales/sale/' + order.id">{{
        order.number
      }}</a>
      <small>{{ order.buyerName }}, {{ order.placedAt | date }}</small>
    </ng-template>
    <ng-template coreTableCell="things" [coreTableCellOf]="orders()" let-order>
      @let first = order.lines[0];
      @if (first) {
        <div class="things">
          <ds-image ratio="1" alt="" [src]="first.picture?.src" />
          <span
            >{{ first.quantity }} × {{ first.listingName }}
            @if (order.lines.length > 1) {
              <small>{{
                'and {count} more' | text: { count: order.lines.length - 1 }
              }}</small>
            }
          </span>
        </div>
      }
    </ng-template>
    <ng-template coreTableCell="status" [coreTableCellOf]="orders()" let-order>
      <core-kind-label [kind]="orderKind" [one]="order" />
    </ng-template>
    <ng-template coreTableCell="due" [coreTableCellOf]="orders()" let-order>
      @if (sendBy(order); as by) {
        <selling-due [at]="by" />
      } @else {
        –
      }
    </ng-template>
    <ng-template coreTableCell="total" [coreTableCellOf]="orders()" let-order>{{
      order.total | money
    }}</ng-template>
  </core-data-table>`,
  styles: `
    :host {
      display: block;
    }
    a {
      white-space: nowrap;
    }
    small {
      display: block;
      color: var(--color-text-muted);
    }
    .things {
      display: grid;
      grid-template-columns: calc(var(--space) * 11) minmax(0, 1fr);
      align-items: center;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
  `,
})
export class SalesTable {
  protected readonly orderKind = ORDER_KIND;
  readonly orders = input.required<readonly Order[]>();
  readonly selectable = input(false, { transform: booleanAttribute });
  readonly chosen = model<Selection>(NOTHING_SELECTED);

  protected readonly columns = COLUMNS;
  protected readonly sendBy = sendBy;
  protected readonly nameOf = ORDER_KIND.titleOf;
  protected readonly idOf = ({ id }: Order) => id;
}
