import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ListingCollection } from '@marketplace/entities/listing/ui';
import { GrowthAdvisorStore } from '@marketplace/seller-success/growth-advisor/data-access';
import {
  DemandNearYouOptions,
  readDemandNearYouOptions,
} from '../demand-near-you-options';

/** What people save the most. */
@Component({
  selector: 'seller-success-demand-near-you-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    ListingCollection,
    LoadingState,
    TextPipe,
  ],
  template: `@if (listings.hasValue()) {
      @if (!listings.value().items.length) {
        <ds-empty-state
          [heading]="'Nothing is in demand yet' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <entity-listing-collection
          even
          [label]="options.title | text"
          link="seller-success/growth-advisor/growth-opportunity"
          [listings]="listings.value().items"
        />
      }
    } @else if (listings.error()) {
      <core-error-message
        message="We couldn’t load the listings"
        (retry)="listings.reload()"
      />
    } @else {
      <ds-loading-state like="tile" [count]="4" [label]="'Loading' | text" />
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
    '[hidden]': `options.whenEmpty === 'hide' && ((listings.hasValue() && !listings.value().items.length))`,
  },
})
export class DemandNearYouWidget {
  private readonly widget = injectWidget<DemandNearYouOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(GrowthAdvisorStore);
  protected readonly options = readDemandNearYouOptions(this.widget.options);
  protected readonly listings = this.store.list(() => ({
    sort: '-favorites',
    filters: { status: 'live' },
    pageSize: this.options.count,
  }));
}
