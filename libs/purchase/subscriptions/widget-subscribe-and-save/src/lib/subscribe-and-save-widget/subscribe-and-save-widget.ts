import { Component, computed, inject } from '@angular/core';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import {
  OfferedPlan,
  PlanColumns,
  PlanTable,
} from '@marketplace/core/catalog/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { SubscriptionsStore } from '@marketplace/purchase/subscriptions/data-access';
import {
  SubscribeAndSaveOptions,
  readSubscribeAndSaveOptions,
} from '../subscribe-and-save-options';

/** For what people buy again and again: cheaper when it comes by itself. */
@Component({
  selector: 'purchase-subscribe-and-save-widget',
  imports: [PlanColumns, PlanTable, WidgetFrame],
  templateUrl: './subscribe-and-save-widget.html',
  styles: `
    :host {
      display: block;
    }
  `,
})
export class SubscribeAndSaveWidget {
  private readonly widget = injectWidget<SubscribeAndSaveOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SubscriptionsStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'columns';
  protected readonly options = readSubscribeAndSaveOptions(this.widget.options);
  protected readonly listing = this.store.listing(() => this.listingId);
  protected readonly plans = computed((): readonly OfferedPlan[] => {
    const amount = this.listing.hasValue()
      ? (this.listing.value()?.price.amount ?? 0)
      : 0;
    return [
      {
        name: 'Every two weeks',
        price: Math.round(amount * 0.9),
        text: 'For what runs out quickly',
        includes: 'Ten percent less; Skip one whenever you like',
      },
      {
        name: 'Every month',
        price: Math.round(amount * 0.93),
        text: 'What fits most people',
        includes: 'Seven percent less; Skip one whenever you like',
      },
      {
        name: 'Every three months',
        price: Math.round(amount * 0.95),
        text: 'For what lasts a while',
        includes: 'Five percent less; Skip one whenever you like',
      },
    ];
  });
}
