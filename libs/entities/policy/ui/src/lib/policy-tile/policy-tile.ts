import { Component, input } from '@angular/core';
import { NumberPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Policy } from '@marketplace/entities/policy/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { PolicyTitlePipe } from '../policy-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-policy-tile',
  imports: [CardLink, Icon, MarketLink, NumberPipe, PolicyTitlePipe],
  templateUrl: './policy-tile.html',
  styleUrl: './policy-tile.scss',
})
export class PolicyTile {
  readonly policy = input.required<Policy>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
