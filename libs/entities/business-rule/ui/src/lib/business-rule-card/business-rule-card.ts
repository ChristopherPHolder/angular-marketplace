import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { BusinessRule } from '@marketplace/entities/business-rule/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { BusinessRuleHighlight } from '../business-rule-highlight/business-rule-highlight';
import { BusinessRuleLabel } from '../business-rule-label/business-rule-label';
import { BusinessRuleTitlePipe } from '../business-rule-title-pipe';

/** Rule for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-business-rule-card',
  imports: [
    BusinessRuleHighlight,
    BusinessRuleLabel,
    BusinessRuleTitlePipe,
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './business-rule-card.html',
  styleUrl: './business-rule-card.scss',
})
export class BusinessRuleCard {
  readonly businessRule = input.required<BusinessRule>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
