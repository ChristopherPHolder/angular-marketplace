import { Component, input } from '@angular/core';
import { BlockHeading } from '@marketplace/blocks/parts/ui';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Video } from '@marketplace/design-system/video';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingTitlePipe } from '@marketplace/entities/listing/ui';
import { VideoReelOptions } from '../video-reel-options';

/**
 * One video as tall as a phone. The next one snaps into its place from below.
 */
@Component({
  selector: 'blocks-video-reel-vertical',
  imports: [
    BlockHeading,
    Icon,
    ListingTitlePipe,
    MarketLink,
    MoneyPipe,
    TextPipe,
    Video,
  ],
  template: `<div class="reel">
    <blocks-block-heading [heading]="options().title" />
    <ul tabindex="0" [attr.aria-label]="options().title | text">
      @for (one of listings(); track one.id) {
        <li>
          <ds-video
            cover
            ratio="auto"
            [src]="one.videoAddress ?? ''"
            [poster]="one.pictures[0]?.src"
            [label]="one | listingTitle"
            [playLabel]="'Play' | text"
            [pauseLabel]="'Pause' | text"
            ambient
          />
          <a [coreMarketLink]="'listing/details/' + one.id"
            ><b>{{ one | listingTitle }}</b> {{ one.price | money }}
            <ds-icon name="arrow-right"
          /></a>
        </li>
      }
    </ul>
  </div>`,
  styleUrl: './video-reel-vertical.scss',
})
export class VideoReelVertical {
  readonly options = input.required<VideoReelOptions>();
  readonly listings = input.required<readonly Listing[]>();
}
