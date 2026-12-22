import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { OffersStore } from '@marketplace/purchase/offers/data-access';
import {
  OfferStatusOptions,
  readOfferStatusOptions,
} from '../offer-status-options';
import { OfferStatusSkeleton } from '../offer-status-skeleton/offer-status-skeleton';
import { OfferStatusView } from '../offer-status-view/offer-status-view';

/** Where somebody’s own offer stands, and whose turn it is. */
@Component({
  selector: 'purchase-offer-status-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    OfferStatusSkeleton,
    OfferStatusView,
    TextPipe,
  ],
  template: `@if (offers.hasValue()) {
      @if (!offers.value().items.length) {
        <ds-empty-state
          [heading]="'You haven’t offered anything yet' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <purchase-offer-status-view [one]="offers.value().items[0]" />
      }
    } @else if (offers.error()) {
      <core-error-message
        message="We couldn’t load the offers"
        (retry)="offers.reload()"
      />
    } @else {
      <purchase-offer-status-skeleton />
    }`,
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
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((offers.hasValue() && !offers.value().items.length))`,
  },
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
