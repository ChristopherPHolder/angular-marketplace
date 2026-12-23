import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Release } from '@marketplace/entities/release/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ReleaseHighlight } from '../release-highlight/release-highlight';
import { ReleaseLabel } from '../release-label/release-label';
import { ReleaseTitlePipe } from '../release-title-pipe';

/** Release for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-release-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    ReleaseHighlight,
    ReleaseLabel,
    ReleaseTitlePipe,
    TextPipe,
  ],
  templateUrl: './release-card.html',
  styleUrl: './release-card.scss',
})
export class ReleaseCard {
  readonly release = input.required<Release>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
