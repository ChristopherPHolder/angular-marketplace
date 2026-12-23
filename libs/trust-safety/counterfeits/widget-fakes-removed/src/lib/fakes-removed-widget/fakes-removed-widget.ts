import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ListingCollection } from '@marketplace/entities/listing/ui';
import { CounterfeitsStore } from '@marketplace/trust-safety/counterfeits/data-access';
import {
  FakesRemovedOptions,
  readFakesRemovedOptions,
} from '../fakes-removed-options';

/** Listings taken down as counterfeit. */
@Component({
  selector: 'trust-safety-fakes-removed-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    ListingCollection,
    LoadingState,
    TextPipe,
  ],
  template: `@if (listings.hasValue()) {
      @if (!listings.value().items.length) {
        <ds-empty-state [heading]="'Nothing was removed' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <entity-listing-collection
          even
          [label]="options.title | text"
          link="trust-safety/counterfeits/counterfeit-case"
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
export class FakesRemovedWidget {
  private readonly widget = injectWidget<FakesRemovedOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CounterfeitsStore);
  protected readonly options = readFakesRemovedOptions(this.widget.options);
  protected readonly listings = this.store.list(() => ({
    sort: '-publishedAt',
    filters: { status: 'rejected' },
    pageSize: this.options.count,
  }));
}
