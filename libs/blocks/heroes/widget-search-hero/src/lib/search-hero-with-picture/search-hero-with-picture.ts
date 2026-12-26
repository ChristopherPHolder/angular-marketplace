import { Component, computed, input } from '@angular/core';
import { BlockHeading, BlockSearch } from '@marketplace/blocks/parts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { SearchHeroOptions } from '../search-hero-options';

/** Only from the server the page came from. */
const OWN_FILE = /^\/(?!\/)[\w./-]+$/;

/** The question on a picture as wide as the window, with the usual answers below it. */
@Component({
  selector: 'blocks-search-hero-with-picture',
  imports: [BlockHeading, BlockSearch, MarketLink, TextPipe],
  templateUrl: './search-hero-with-picture.html',
  styleUrl: './search-hero-with-picture.scss',
})
export class SearchHeroWithPicture {
  readonly options = input.required<SearchHeroOptions>();

  protected readonly picture = computed(() => {
    const { picture } = this.options();
    return OWN_FILE.test(picture) ? picture : undefined;
  });
}
