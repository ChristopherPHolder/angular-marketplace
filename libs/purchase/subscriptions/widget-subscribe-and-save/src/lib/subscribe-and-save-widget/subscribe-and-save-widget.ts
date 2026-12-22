import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { SubscriptionsStore } from '@marketplace/purchase/subscriptions/data-access';
import { SubscribeAndSaveColumns } from '../subscribe-and-save-columns/subscribe-and-save-columns';
import {
  SubscribeAndSaveOptions,
  readSubscribeAndSaveOptions,
} from '../subscribe-and-save-options';
import { SubscribeAndSavePlan } from '../subscribe-and-save-plan';
import { SubscribeAndSaveSkeleton } from '../subscribe-and-save-skeleton/subscribe-and-save-skeleton';
import { SubscribeAndSaveTable } from '../subscribe-and-save-table/subscribe-and-save-table';

/** For what people buy again and again: cheaper when it comes by itself. */
@Component({
  selector: 'purchase-subscribe-and-save-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    SubscribeAndSaveColumns,
    SubscribeAndSaveSkeleton,
    SubscribeAndSaveTable,
    TextPipe,
  ],
  templateUrl: './subscribe-and-save-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
  host: { '[hidden]': `options.whenEmpty === 'hide' && (!listingId)` },
})
export class SubscribeAndSaveWidget {
  private readonly widget = injectWidget<SubscribeAndSaveOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SubscriptionsStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'columns';
  protected readonly options = readSubscribeAndSaveOptions(this.widget.options);
  protected readonly listing = this.store.listing(() => this.listingId);
  protected readonly plans = computed((): readonly SubscribeAndSavePlan[] => {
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
