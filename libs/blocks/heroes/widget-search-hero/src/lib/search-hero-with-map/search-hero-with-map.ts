import { Component, computed, inject, input, signal } from '@angular/core';
import { HeroesHeading, HeroesSearch } from '@marketplace/blocks/heroes/ui';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Maps } from '@marketplace/core/maps/data-access';
import { PlaceMap } from '@marketplace/core/maps/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Listing, listingTitle } from '@marketplace/entities/listing/model';
import { ListingTitlePipe } from '@marketplace/entities/listing/ui';
import { Bounds } from '@marketplace/toolkit/geometry';
import { SearchHeroOptions } from '../search-hero-options';

/** A map of what is close, and the question on a card above it. */
@Component({
  selector: 'blocks-search-hero-with-map',
  imports: [
    HeroesHeading,
    HeroesSearch,
    ListingTitlePipe,
    MarketLink,
    MediaImage,
    MoneyPipe,
    PlaceMap,
    TextPipe,
  ],
  templateUrl: './search-hero-with-map.html',
  styleUrl: './search-hero-with-map.scss',
})
export class SearchHeroWithMap {
  readonly options = input.required<SearchHeroOptions>();
  readonly listings = input.required<readonly Listing[]>();

  private readonly maps = inject(Maps);
  private readonly texts = inject(Texts);

  protected readonly places = computed(() =>
    this.listings().map((listing) => ({
      id: listing.id,
      label: listingTitle(listing),
      text: this.texts.money(listing.price),
      coordinates: listing.location.coordinates,
    })),
  );
  protected readonly area = signal<Bounds | undefined>(undefined);
  private readonly shapes = this.maps.shapes(this.area);
  protected readonly ground = computed(() =>
    this.shapes.hasValue() ? this.shapes.value() : [],
  );
  protected readonly selected = signal<string | undefined>(undefined);
  protected readonly chosen = computed(() =>
    this.listings().find(({ id }) => id === this.selected()),
  );
}
