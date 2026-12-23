import { Component, inject } from '@angular/core';
import { BoostsStore } from '@marketplace/advertising/boosts/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ListingCollection } from '@marketplace/entities/listing/ui';
import {
  SponsoredListingsOptions,
  readSponsoredListingsOptions,
} from '../sponsored-listings-options';

/** Listings somebody pays to have seen, marked as ads by their heading. */
@Component({
  selector: 'advertising-sponsored-listings-widget',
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
          [heading]="'There are no sponsored listings right now' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <entity-listing-collection
          [like]="like"
          even
          [label]="options.title | text"
          link="listing/details"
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
export class SponsoredListingsWidget {
  private readonly widget = injectWidget<SponsoredListingsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(BoostsStore);
  protected readonly design = this.widget.design ?? 'in-a-grid';
  protected readonly options = readSponsoredListingsOptions(
    this.widget.options,
  );
  protected readonly listings = this.store.listings(() => ({
    sort: '-publishedAt',
    filters: { status: 'live' },
    pageSize: this.options.count,
  }));
  protected readonly like = this.design === 'carousel' ? 'carousel' : 'grid';
}
