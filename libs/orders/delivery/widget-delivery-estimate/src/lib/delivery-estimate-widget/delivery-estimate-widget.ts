import { Component, inject } from '@angular/core';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { DeliveryStore } from '@marketplace/orders/delivery/data-access';
import {
  DeliveryEstimateOptions,
  readDeliveryEstimateOptions,
} from '../delivery-estimate-options';
import { DeliveryEstimateView } from '../delivery-estimate-view/delivery-estimate-view';

/** When the next parcel comes, or that of the order on the page, and where it is until then. */
@Component({
  selector: 'orders-delivery-estimate-widget',
  imports: [DeliveryEstimateView, WidgetFrame],
  template: `
    <core-widget-frame
      [of]="shipments"
      [heading]="label ? '' : options.title"
      [isEmpty]="shipments.hasValue() && !shipments.value().items.length"
      empty="Nothing is on its way to you"
      [whenEmpty]="options.whenEmpty"
      failure="We couldn’t load the deliveries"
      like="card"
    >
      <ng-template>
        <orders-delivery-estimate-view [one]="shipments.value()!.items[0]" />
      </ng-template>
    </core-widget-frame>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class DeliveryEstimateWidget {
  private readonly widget = injectWidget<DeliveryEstimateOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DeliveryStore);
  protected readonly options = readDeliveryEstimateOptions(this.widget.options);
  private readonly orderId = this.widget.context['orderId'];
  protected readonly shipments = this.store.list(() => ({
    sort: '-sentAt',
    filters: { ...(this.orderId && { orderId: this.orderId }) },
    pageSize: 1,
  }));
}
