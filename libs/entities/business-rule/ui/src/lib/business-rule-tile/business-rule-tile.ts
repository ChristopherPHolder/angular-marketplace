import { Component, input } from '@angular/core';
import { NumberPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { BusinessRule } from '@marketplace/entities/business-rule/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { BusinessRuleTitlePipe } from '../business-rule-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-business-rule-tile',
  imports: [BusinessRuleTitlePipe, CardLink, Icon, MarketLink, NumberPipe],
  templateUrl: './business-rule-tile.html',
  styleUrl: './business-rule-tile.scss',
})
export class BusinessRuleTile {
  readonly businessRule = input.required<BusinessRule>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
