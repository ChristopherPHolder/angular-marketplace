import { Component, computed, inject } from '@angular/core';
import { BoostsStore } from '@marketplace/advertising/boosts/data-access';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectVisitSeed } from '@marketplace/core/page-state/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  ListingCollection,
  chosenCard,
} from '@marketplace/entities/listing/ui';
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
  imports: [ListingCollection, TextPipe, WidgetFrame],
  template: `
    <core-widget-frame
      [of]="listings"
      [heading]="label ? '' : options.title"
      [isEmpty]="listings.hasValue() && !listings.value().items.length"
      empty="There are no sponsored listings right now"
      [whenEmpty]="options.whenEmpty"
      failure="We couldn’t load the listings"
      like="tile"
      [count]="4"
    >
      <ng-template>
        <entity-listing-collection
          [like]="like"
          even
          [single]="design === 'one-by-one'"
          [card]="card"
          [buttons]="options.card === 'with-chips'"
          [seller]="options.card === 'with-chips'"
          [label]="options.title || 'Featured' | text"
          link="listing/details"
          [all]="shown()"
        />
      </ng-template>
    </core-widget-frame>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class SponsoredListingsWidget {
  private readonly widget = injectWidget<SponsoredListingsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(BoostsStore);
  protected readonly design = this.widget.design ?? 'in-a-grid';
  protected readonly options = readSponsoredListingsOptions(
    this.widget.options,
  );
  protected readonly card = chosenCard(this.options.card);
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
