import { Component, input } from '@angular/core';
import { BlockHeading } from '@marketplace/blocks/parts/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { BrandWallOptions } from '../brand-wall-options';

/** A quiet board with a name in each field. */
@Component({
  selector: 'blocks-brand-wall-logos',
  imports: [BlockHeading, MarketLink],
  templateUrl: './brand-wall-logos.html',
  styleUrl: './brand-wall-logos.scss',
})
export class BrandWallLogos {
  readonly options = input.required<BrandWallOptions>();
}
