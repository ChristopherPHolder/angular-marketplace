import { Component, inject } from '@angular/core';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { OffersStore } from '@marketplace/purchase/offers/data-access';
import {
  OfferStatusOptions,
  readOfferStatusOptions,
} from '../offer-status-options';
import { OfferStatusView } from '../offer-status-view/offer-status-view';

/** Where somebody’s own offer stands, and whose turn it is. */
@Component({
  selector: 'purchase-offer-status-widget',
  imports: [OfferStatusView, WidgetFrame],
  template: `
    <core-widget-frame
      [of]="offers"
      [heading]="label ? '' : options.title"
      [isEmpty]="offers.hasValue() && !offers.value().items.length"
      empty="You haven’t offered anything yet"
      [whenEmpty]="options.whenEmpty"
      failure="We couldn’t load the offers"
      like="card"
    >
      <ng-template>
        <purchase-offer-status-view [one]="offers.value()!.items[0]" />
      </ng-template>
    </core-widget-frame>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class OfferStatusWidget {
  private readonly widget = injectWidget<OfferStatusOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(OffersStore);
  private readonly listingId = this.widget.context['listingId'];
  protected readonly options = readOfferStatusOptions(this.widget.options);
  protected readonly offers = this.store.list(() => ({
    sort: '-madeAt',
    filters: { ...(this.listingId && { listingId: this.listingId }) },
    pageSize: 1,
  }));
}
