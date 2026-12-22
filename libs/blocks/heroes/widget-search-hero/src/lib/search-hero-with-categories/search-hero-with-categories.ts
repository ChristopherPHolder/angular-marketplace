import { Component, input } from '@angular/core';
import { HeroesHeading, HeroesSearch } from '@marketplace/blocks/heroes/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Category } from '@marketplace/entities/category/model';
import { CategoryTitlePipe } from '@marketplace/entities/category/ui';
import { SearchHeroOptions } from '../search-hero-options';

/** The question in ink, and a shelf of categories that stands half in it. */
@Component({
  selector: 'blocks-search-hero-with-categories',
  imports: [
    CategoryTitlePipe,
    HeroesHeading,
    HeroesSearch,
    MarketLink,
    MediaImage,
  ],
  templateUrl: './search-hero-with-categories.html',
  styleUrl: './search-hero-with-categories.scss',
})
export class SearchHeroWithCategories {
  readonly options = input.required<SearchHeroOptions>();
  readonly categories = input.required<readonly Category[]>();
}
