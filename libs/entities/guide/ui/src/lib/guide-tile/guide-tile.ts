import { Component, computed, input } from '@angular/core';
import { NumberPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { Guide, guideTitle } from '@marketplace/entities/guide/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** A small square for a shelf or a dashboard: the picture with its name on it. */
@Component({
  selector: 'entity-guide-tile',
  imports: [CardLink, Image, MarketLink, NumberPipe],
  templateUrl: './guide-tile.html',
  styleUrl: './guide-tile.scss',
})
export class GuideTile {
  readonly guide = input.required<Guide>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => guideTitle(this.guide()));
}
