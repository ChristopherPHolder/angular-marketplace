import { Component, inject } from '@angular/core';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { HandoverStore } from '@marketplace/orders/handover/data-access';
import {
  HandoverStatusOptions,
  readHandoverStatusOptions,
} from '../handover-status-options';
import { HandoverStatusView } from '../handover-status-view/handover-status-view';

/** For what people fetch themselves: what is left to do until it is theirs. */
@Component({
  selector: 'orders-handover-status-widget',
  imports: [HandoverStatusView, WidgetFrame],
  template: `
    <core-widget-frame
      [of]="orders"
      [heading]="label ? '' : options.title"
      [isEmpty]="orders.hasValue() && !orders.value().items.length"
      empty="You have nothing to pick up"
      [whenEmpty]="options.whenEmpty"
      failure="We couldn’t load the orders"
      like="card"
    >
      <ng-template>
        <orders-handover-status-view [one]="orders.value()!.items[0]" />
      </ng-template>
    </core-widget-frame>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class HandoverStatusWidget {
  private readonly widget = injectWidget<HandoverStatusOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HandoverStore);
  protected readonly options = readHandoverStatusOptions(this.widget.options);
  protected readonly orders = this.store.list(() => ({
    sort: '-placedAt',
    filters: { deliveryMode: 'pickup' },
    pageSize: 1,
  }));
}
