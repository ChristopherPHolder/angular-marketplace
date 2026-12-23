import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  PURCHASE_ORDER_STATUSES,
  PurchaseOrder,
  PurchaseOrderStatus,
} from '@marketplace/entities/purchase-order/model';

const WAY: readonly PurchaseOrderStatus[] = [
  'draft',
  'waiting',
  'approved',
  'ordered',
  'partly-received',
  'received',
];

/** What there is to know about this purchase order. */
@Component({
  selector: 'purchasing-approve-a-purchase-page-story',
  imports: [StatusWay, TextPipe],
  template: `<core-status-way
      [status]="purchaseOrder().status"
      [statuses]="statuses"
      [way]="way"
    />
    @if (purchaseOrder().note; as note) {
      <section>
        <h2>{{ 'Note' | text }}</h2>
        <p>{{ note }}</p>
      </section>
    }
    @if (purchaseOrder().answer; as answer) {
      <section>
        <h2>{{ 'Why not' | text }}</h2>
        <p>{{ answer }}</p>
      </section>
    } `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
    }
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    p {
      max-inline-size: 68ch;
      margin: 0;
      line-height: 1.6;
      white-space: pre-line;
    }
  `,
})
export class ApproveAPurchasePageStory {
  readonly purchaseOrder = input.required<PurchaseOrder>();

  protected readonly statuses = PURCHASE_ORDER_STATUSES;
  protected readonly way = WAY;
}
