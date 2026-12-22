import { Component, input } from '@angular/core';
import { BlockHeading } from '@marketplace/blocks/parts/ui';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Link } from '@marketplace/design-system/link';
import { Masonry, MasonryItem } from '@marketplace/design-system/masonry';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingTitlePipe } from '@marketplace/entities/listing/ui';
import { ListingGridOptions } from '../listing-grid-options';

/** Cut to a few heights, because most pictures of a market have the same one. */
const RATIOS = ['4 / 5', '1', '3 / 4', '5 / 4', '2 / 3'];

/**
 * Pictures of different heights, packed like bricks, with the name on them.
 */
@Component({
  selector: 'blocks-listing-grid-masonry',
  imports: [
    BlockHeading,
    Link,
    ListingTitlePipe,
    MarketLink,
    Masonry,
    MasonryItem,
    MediaImage,
    MoneyPipe,
    TextPipe,
  ],
  templateUrl: './listing-grid-masonry.html',
  styles: `
    .top {
      display: flex;
      align-items: end;
      justify-content: space-between;
      gap: calc(var(--space) * 4);
      margin-block-end: calc(var(--space) * 4);
      color: var(--color-text);
    }
    .top a {
      flex: none;
      font: 600 1rem var(--font-body);
    }
    .brick {
      position: relative;
      display: grid;
      align-items: end;
      overflow: hidden;
      border-radius: calc(var(--radius) * 1.5);
      background: var(--color-border);
      color: var(--color-background);
      text-decoration: none;
    }
    core-media-image {
      position: absolute;
      inset: 0;
      transition: scale calc(var(--motion) * 2);
    }
    .words {
      position: relative;
      display: grid;
      gap: calc(var(--space) * 0.5);
      padding: 0 calc(var(--space) * 3) calc(var(--space) * 3);
      padding-block-start: calc(var(--space) * 10);
      background: linear-gradient(
        transparent,
        color-mix(in srgb, var(--color-text) 78%, transparent)
          calc(calc(var(--space) * 10) - var(--space))
      );
      font: 400 0.9375rem var(--font-body);
    }
    b {
      font: 600 1rem / 1.25 var(--font-heading);
    }
    @media (hover: hover) {
      .brick:hover core-media-image {
        scale: 1.05;
      }
    }
    a:focus-visible {
      outline: 2px solid var(--color-focus);
      outline-offset: 3px;
    }
  `,
})
export class ListingGridMasonry {
  readonly options = input.required<ListingGridOptions>();
  readonly listings = input.required<readonly Listing[]>();

  protected readonly RATIOS = RATIOS;
}
