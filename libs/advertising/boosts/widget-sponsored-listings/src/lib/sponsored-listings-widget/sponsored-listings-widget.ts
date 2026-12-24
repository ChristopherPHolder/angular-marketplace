import { Component, computed, inject } from '@angular/core';
import { BoostsStore } from '@marketplace/advertising/boosts/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectVisitSeed } from '@marketplace/core/page-state/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ListingCollection } from '@marketplace/entities/listing/ui';
import { shuffle } from '@marketplace/toolkit/collections';
import {
  SponsoredListingsOptions,
  readSponsoredListingsOptions,
} from '../sponsored-listings-options';

/** Enough for everybody to have a turn, and still one request. */
const DRAWN_FROM = 100;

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
        @if (!label && options.title) {
          <h2>{{ options.title | text }}</h2>
        }
        <entity-listing-collection
          [like]="like"
          even
          [single]="design === 'one-by-one'"
          [card]="options.card === 'with-chips' ? 'chips' : undefined"
          [buttons]="options.card === 'with-chips'"
          [seller]="options.card === 'with-chips'"
          [label]="options.title || 'Featured' | text"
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
  private readonly isByChance = this.options.order === 'by-chance';
  private readonly seed = injectVisitSeed('sponsored-listings');
  protected readonly listings = this.store.listings(() => ({
    sort: '-publishedAt',
    filters: { status: 'live', sponsored: 'true' },
    pageSize: this.isByChance ? DRAWN_FROM : this.options.count,
  }));
  protected readonly shown = computed(() => {
    const found = this.listings.hasValue() ? this.listings.value().items : [];
    return this.isByChance
      ? shuffle(found, this.seed).slice(0, this.options.count)
      : found;
  });
  protected readonly like = this.design === 'in-a-grid' ? 'grid' : 'carousel';
}
