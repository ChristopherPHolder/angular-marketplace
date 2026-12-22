import { Component, computed, input } from '@angular/core';

import { Icon } from '@marketplace/design-system/icon';
import { Claim, claimTitle } from '@marketplace/entities/claim/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** Its name in a line of text, with a small icon. */
@Component({
  selector: 'entity-claim-label',
  imports: [Icon, MarketLink],
  templateUrl: './claim-label.html',
  styleUrl: './claim-label.scss',
})
export class ClaimLabel {
  readonly claim = input.required<Claim>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => claimTitle(this.claim()));
}
