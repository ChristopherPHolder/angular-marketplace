import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ListingCollection } from '@marketplace/entities/listing/ui';
import { PurchaseListsStore } from '@marketplace/procurement/purchase-lists/data-access';
import {
  UnavailableEntriesOptions,
  readUnavailableEntriesOptions,
} from '../unavailable-entries-options';

/** Entries of the list that can not be bought at the moment. */
@Component({
  selector: 'procurement-unavailable-entries-widget',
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
          [heading]="'Everything on the list is available' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <entity-listing-collection
          like="rows"
          [label]="options.title | text"
          link="procurement/purchase-lists/purchase-list"
          [listings]="listings.value().items"
        />
      }
    } @else if (listings.error()) {
      <core-error-message
        message="We couldn’t load the listings"
        (retry)="listings.reload()"
      />
    } @else {
      <ds-loading-state like="list" [label]="'Loading' | text" />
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
export class UnavailableEntriesWidget {
  private readonly widget = injectWidget<UnavailableEntriesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PurchaseListsStore);
  protected readonly options = readUnavailableEntriesOptions(
    this.widget.options,
  );
  protected readonly listings = this.store.listings(() => ({
    sort: '-publishedAt',
    filters: { status: 'sold' },
    pageSize: this.options.count,
  }));
}
