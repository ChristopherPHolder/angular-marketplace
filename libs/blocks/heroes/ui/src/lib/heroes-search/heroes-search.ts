import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { HeroesSearching } from '../heroes-searching';

/** One large field to search the market with. */
@Component({
  selector: 'blocks-heroes-search',
  imports: [HeroesSearching, Icon, TextPipe],
  template: `<form blocksHeroesSearching>
    <ds-icon name="search" [size]="22" />
    <input
      type="search"
      name="q"
      enterkeyhint="search"
      autocomplete="off"
      [placeholder]="placeholder() | text"
      [attr.aria-label]="'Search' | text"
    />
    <button type="submit">
      <span>{{ 'Search' | text }}</span
      ><ds-icon name="arrow-right" />
    </button>
  </form>`,
  styleUrl: './heroes-search.scss',
})
export class HeroesSearch {
  readonly placeholder = input('What are you looking for?');
}
