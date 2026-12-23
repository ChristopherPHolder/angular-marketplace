import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { TranslationsStore } from '@marketplace/cross-border/translations/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ListingCollection } from '@marketplace/entities/listing/ui';
import {
  MissingLanguagesOptions,
  readMissingLanguagesOptions,
} from '../missing-languages-options';

/** Listings that are only in one language. */
@Component({
  selector: 'cross-border-missing-languages-widget',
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
          [heading]="'Every language is there' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <entity-listing-collection
          even
          [label]="options.title | text"
          link="cross-border/translations/listing-translation"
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
export class MissingLanguagesWidget {
  private readonly widget = injectWidget<MissingLanguagesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TranslationsStore);
  protected readonly options = readMissingLanguagesOptions(this.widget.options);
  protected readonly listings = this.store.list(() => ({
    sort: '-publishedAt',
    filters: { status: 'draft' },
    pageSize: this.options.count,
  }));
}
