import { Component, input } from '@angular/core';
import { HeroesSearching } from '@marketplace/blocks/heroes/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Category } from '@marketplace/entities/category/model';
import { CategoryTitlePipe } from '@marketplace/entities/category/ui';

/** One sentence with gaps to fill in, as large as a headline. */
@Component({
  selector: 'blocks-search-hero-conversational',
  imports: [Button, CategoryTitlePipe, HeroesSearching, Icon, TextPipe],
  templateUrl: './search-hero-conversational.html',
  styleUrl: './search-hero-conversational.scss',
})
export class SearchHeroConversational {
  readonly categories = input.required<readonly Category[]>();
}
