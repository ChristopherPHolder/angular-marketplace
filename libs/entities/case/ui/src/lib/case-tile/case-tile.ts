import { Component, computed, input } from '@angular/core';

import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Case, caseTitle } from '@marketplace/entities/case/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-case-tile',
  imports: [CardLink, Icon, MarketLink],
  templateUrl: './case-tile.html',
  styleUrl: './case-tile.scss',
})
export class CaseTile {
  readonly case = input.required<Case>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => caseTitle(this.case()));
}
