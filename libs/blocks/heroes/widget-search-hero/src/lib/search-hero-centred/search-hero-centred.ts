import { Component, input } from '@angular/core';
import { BlockHeading, BlockSearch } from '@marketplace/blocks/parts/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Listing } from '@marketplace/entities/listing/model';
import { SearchHeroOptions } from '../search-hero-options';

/** The question in the middle, with new things peeking in from the sides. */
@Component({
  selector: 'blocks-search-hero-centred',
  imports: [BlockHeading, BlockSearch, MediaImage],
  template: `<div class="hero">
    <ul aria-hidden="true">
      @for (listing of listings().slice(0, 6); track listing.id) {
        <li>
          @if (listing.pictures[0]; as picture) {
            <core-media-image
              ratio="auto"
              [picture]="picture"
              [sizes]="{ phone: '30vw', desktop: '12rem' }"
            />
          }
        </li>
      }
    </ul>
    <div class="words">
      <blocks-block-heading
        [heading]="options().title"
        [text]="options().text"
        centred
        [level]="1"
      />
      <blocks-block-search
        [placeholder]="options().placeholder"
        [asks]="options().asks"
      />
    </div>
  </div>`,
  styleUrl: './search-hero-centred.scss',
})
export class SearchHeroCentred {
  readonly options = input.required<SearchHeroOptions>();
  readonly listings = input.required<readonly Listing[]>();
}
