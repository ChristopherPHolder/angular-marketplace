import { Component, inject } from '@angular/core';
import { BoostsStore } from '@marketplace/advertising/boosts/data-access';
import { TextPipe } from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { ListingCollection } from '@marketplace/entities/listing/ui';
import {
  SponsoredListingsOptions,
  readSponsoredListingsOptions,
} from '../sponsored-listings-options';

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
          [label]="options.title | text"
          link="listing/details"
          [all]="listings.value()!.items"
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
  protected readonly listings = this.store.listings(() => ({
    sort: '-publishedAt',
    filters: { status: 'live' },
    pageSize: this.options.count,
  }));
  protected readonly like = this.design === 'carousel' ? 'carousel' : 'grid';
}
