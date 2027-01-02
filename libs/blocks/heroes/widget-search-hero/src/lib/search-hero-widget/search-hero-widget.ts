import { Component, computed, inject } from '@angular/core';
import { HeroesStore } from '@marketplace/blocks/heroes/data-access';
import { injectWidget } from '@marketplace/core/widgets/util';
import { SearchHeroCentred } from '../search-hero-centred/search-hero-centred';
import { SearchHeroOnTheWater } from '../search-hero-on-the-water/search-hero-on-the-water';
import {
  SearchHeroOptions,
  readSearchHeroOptions,
} from '../search-hero-options';
import { SearchHeroWithPicture } from '../search-hero-with-picture/search-hero-with-picture';
import { SearchHeroSplit } from '../search-hero-split/search-hero-split';
import { SearchHeroWithMap } from '../search-hero-with-map/search-hero-with-map';

/** A question, and a field to answer it. */
@Component({
  selector: 'blocks-search-hero-widget',
  imports: [
    SearchHeroCentred,
    SearchHeroOnTheWater,
    SearchHeroSplit,
    SearchHeroWithMap,
    SearchHeroWithPicture,
  ],
  template: `@switch (design) {
    @case ('split') {
      <blocks-search-hero-split [options]="options" [listings]="listings()" />
    }
    @case ('with-map') {
      <blocks-search-hero-with-map
        [options]="options"
        [listings]="listings()"
      />
    }
    @case ('with-picture') {
      <blocks-search-hero-with-picture [options]="options" />
    }
    @case ('on-the-water') {
      <blocks-search-hero-on-the-water [options]="options" />
    }
    @default {
      <blocks-search-hero-centred [options]="options" [listings]="listings()" />
    }
  }`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
  `,
})
export class SearchHeroWidget {
  private readonly widget = injectWidget<SearchHeroOptions>();
  private readonly store = inject(HeroesStore);
  protected readonly design = this.widget.design ?? 'centred';
  protected readonly options = readSearchHeroOptions(this.widget.options);
  private readonly listingsPage = this.store.listings(() => ({
    filters: { status: 'live' },
    sort: '-publishedAt',
    pageSize: 12,
  }));
  protected readonly listings = computed(() =>
    this.listingsPage.hasValue()
      ? (this.listingsPage.value()?.items ?? [])
      : [],
  );
}
