import { Component, input } from '@angular/core';
import { BlockHeading } from '@marketplace/blocks/parts/ui';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingTitlePipe } from '@marketplace/entities/listing/ui';
import { LookbookOptions } from '../lookbook-options';

/**
 * Pictures laid over each other like cuttings on a table, with the words
 * between them.
 */
@Component({
  selector: 'blocks-lookbook-collage',
  imports: [
    BlockHeading,
    Button,
    ListingTitlePipe,
    MarketLink,
    MediaImage,
    MoneyPipe,
    TextPipe,
  ],
  templateUrl: './lookbook-collage.html',
  styleUrl: './lookbook-collage.scss',
})
export class LookbookCollage {
  readonly options = input.required<LookbookOptions>();
  readonly listings = input.required<readonly Listing[]>();
}
