import { Component, computed, input } from '@angular/core';
import { MoneyPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Claim, claimTitle } from '@marketplace/entities/claim/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-claim-tile',
  imports: [CardLink, Icon, MarketLink, MoneyPipe],
  templateUrl: './claim-tile.html',
  styleUrl: './claim-tile.scss',
})
export class ClaimTile {
  readonly claim = input.required<Claim>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => claimTitle(this.claim()));
}
