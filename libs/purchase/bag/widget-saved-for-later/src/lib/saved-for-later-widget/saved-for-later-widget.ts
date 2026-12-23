import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ListingCollection } from '@marketplace/entities/listing/ui';
import { BagStore } from '@marketplace/purchase/bag/data-access';
import {
  SavedForLaterOptions,
  readSavedForLaterOptions,
} from '../saved-for-later-options';

/** What somebody took out of the bag to think about. */
@Component({
  selector: 'purchase-saved-for-later-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    ListingCollection,
    LoadingState,
    TextPipe,
  ],
  template: `@if (listings.hasValue()) {
      @if (!shown().length) {
        <ds-empty-state
          [heading]="'You have kept nothing for later' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <entity-listing-collection
          [like]="like"
          [label]="options.title | text"
          link="listing/details"
          [listings]="shown()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((listings.hasValue() && !shown().length))`,
  },
})
export class SavedForLaterWidget {
  private readonly widget = injectWidget<SavedForLaterOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(BagStore);
  protected readonly design = this.widget.design ?? 'rows';
  protected readonly options = readSavedForLaterOptions(this.widget.options);
  protected readonly listings = this.store.savedForLater();
  protected readonly shown = computed(() =>
    (this.listings.hasValue() ? (this.listings.value() ?? []) : []).slice(
      0,
      this.options.count,
    ),
  );
  protected readonly like = this.design === 'carousel' ? 'carousel' : 'rows';
}
