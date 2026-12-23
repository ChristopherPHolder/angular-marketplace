import { Component, computed, inject } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { EditorStore } from '@marketplace/selling/editor/data-access';
import { ReadinessList } from '@marketplace/selling/editor/ui';
import { editorValuesOf, readinessOf } from '@marketplace/selling/editor/util';
import {
  ListingQualityOptions,
  readListingQualityOptions,
} from '../listing-quality-options';

/** Next to one of a seller's listings: how good it is, and what to do about it. */
@Component({
  selector: 'selling-listing-quality-widget',
  imports: [ErrorMessage, LoadingState, ReadinessList, TextPipe],
  template: `@if (readiness(); as readiness) {
      @if (!label) {
        <h2>{{ options.title | text }}</h2>
      }
      <selling-readiness-list
        [readiness]="readiness"
        [most]="options.most"
        [link]="'selling/editor/edit-a-listing/' + id()"
      />
    } @else if (listing.error()) {
      <core-error-message
        message="We couldn’t load this listing"
        (retry)="listing.reload()"
      />
    } @else if (id()) {
      <ds-loading-state like="text" [label]="'Loading' | text" />
    }`,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 3);
    }
    h2 {
      margin: 0;
      font: 600 1.375rem/1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
  host: { '[hidden]': '!id()' },
})
export class ListingQualityWidget {
  private readonly widget = injectWidget<ListingQualityOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readListingQualityOptions(this.widget.options);

  private readonly catalog = inject(MarketStore).configuration().catalog;

  protected readonly id = () => this.widget.context['listingId'];
  protected readonly listing = inject(EditorStore).one(this.id);
  protected readonly readiness = computed(() => {
    const listing = this.listing.hasValue() ? this.listing.value() : undefined;
    return (
      listing &&
      readinessOf(editorValuesOf(listing), this.catalog[listing.type])
    );
  });
}
