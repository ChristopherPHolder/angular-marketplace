import { Component, input } from '@angular/core';
import { BlockHeading, BlockSearch } from '@marketplace/blocks/parts/ui';
import { MoneyPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingTitlePipe } from '@marketplace/entities/listing/ui';
import { SearchHeroOptions } from '../search-hero-options';

/**
 * The question on a colored half, and one new thing on the other, with its
 * price.
 */
@Component({
  selector: 'blocks-search-hero-split',
  imports: [
    BlockHeading,
    BlockSearch,
    ListingTitlePipe,
    MarketLink,
    MediaImage,
    MoneyPipe,
  ],
  templateUrl: './search-hero-split.html',
  styles: `
    .hero {
      display: grid;
      overflow: hidden;
      border-radius: var(--radius);
      background: var(--color-primary);
      color: var(--color-on-primary);
    }
    .words {
      display: grid;
      align-content: center;
      gap: calc(var(--space) * 6);
      padding: calc(var(--space) * 10)
        clamp(calc(var(--space) * 5), 5cqi, calc(var(--space) * 14));
      --heading-size: clamp(2.25rem, 1.25rem + 5cqi, 5rem);
      --search-radius: var(--radius);
    }
    .picture {
      position: relative;
      min-block-size: 16rem;
      background: color-mix(
        in srgb,
        var(--color-primary),
        var(--color-text) 25%
      );
      color: var(--color-text);
      text-decoration: none;
    }
    core-media-image {
      position: absolute;
      inset: 0;
    }
    .tag {
      position: absolute;
      inset: auto auto calc(var(--space) * 5) 0;
      padding: calc(var(--space) * 2.5) calc(var(--space) * 4);
      border-start-end-radius: var(--radius);
      border-end-end-radius: var(--radius);
      background: var(--color-surface);
      font: 400 0.9375rem var(--font-body);
    }
    b {
      display: block;
    }
    .picture:focus-visible {
      outline: 3px solid var(--color-focus);
      outline-offset: -3px;
    }
    @container (width >= 40rem) {
      .hero {
        grid-template-columns: 1.1fr 1fr;
        min-block-size: max(
          var(--hero-height, 0px),
          clamp(24rem, 44cqi, 34rem)
        );
      }
    }
  `,
})
export class SearchHeroSplit {
  readonly options = input.required<SearchHeroOptions>();
  readonly listings = input.required<readonly Listing[]>();
}
