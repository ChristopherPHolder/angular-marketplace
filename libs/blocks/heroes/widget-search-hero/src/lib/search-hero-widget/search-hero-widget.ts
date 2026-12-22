import { Component, computed, inject } from '@angular/core';
import { HeroesStore } from '@marketplace/blocks/heroes/data-access';
import { injectWidget } from '@marketplace/core/widgets/util';
import { SearchHeroCentred } from '../search-hero-centred/search-hero-centred';
import { SearchHeroConversational } from '../search-hero-conversational/search-hero-conversational';
import {
  SearchHeroOptions,
  readSearchHeroOptions,
} from '../search-hero-options';
import { SearchHeroSkeleton } from '../search-hero-skeleton/search-hero-skeleton';
import { SearchHeroSplit } from '../search-hero-split/search-hero-split';
import { SearchHeroWithCategories } from '../search-hero-with-categories/search-hero-with-categories';
import { SearchHeroWithMap } from '../search-hero-with-map/search-hero-with-map';

/** A question, and a field to answer it. */
@Component({
  selector: 'blocks-search-hero-widget',
  imports: [
    SearchHeroCentred,
    SearchHeroConversational,
    SearchHeroSkeleton,
    SearchHeroSplit,
    SearchHeroWithCategories,
    SearchHeroWithMap,
  ],
  templateUrl: './search-hero-widget.html',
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
  private readonly categoriesPage = this.store.categories(() => ({
    filters: { status: 'visible' },
    sort: 'position',
    pageSize: this.options.count,
  }));
  protected readonly categories = computed(() =>
    this.categoriesPage.hasValue()
      ? (this.categoriesPage.value()?.items ?? [])
      : [],
  );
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
