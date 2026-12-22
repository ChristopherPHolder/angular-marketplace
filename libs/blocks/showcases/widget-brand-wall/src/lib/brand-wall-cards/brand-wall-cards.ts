import { Component, input } from '@angular/core';
import { BlockHeading } from '@marketplace/blocks/parts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { BrandWallOptions } from '../brand-wall-options';

/**
 * A colored card for each, with a large first letter and room for a sentence.
 */
@Component({
  selector: 'blocks-brand-wall-cards',
  imports: [BlockHeading, MarketLink, TextPipe],
  templateUrl: './brand-wall-cards.html',
  styleUrl: './brand-wall-cards.scss',
})
export class BrandWallCards {
  readonly options = input.required<BrandWallOptions>();
}
