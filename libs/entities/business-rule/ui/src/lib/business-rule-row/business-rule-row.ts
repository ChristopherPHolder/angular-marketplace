import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  BUSINESS_RULE_AREA_OPTIONS,
  BusinessRule,
  businessRuleOption,
} from '@marketplace/entities/business-rule/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { BusinessRuleLabel } from '../business-rule-label/business-rule-label';
import { BusinessRuleTitlePipe } from '../business-rule-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-business-rule-row',
  imports: [
    Badge,
    BusinessRuleLabel,
    BusinessRuleTitlePipe,
    CardLink,
    Icon,
    MarketLink,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './business-rule-row.html',
  styleUrl: './business-rule-row.scss',
})
export class BusinessRuleRow {
  readonly businessRule = input.required<BusinessRule>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly areaOption = computed(() =>
    businessRuleOption(BUSINESS_RULE_AREA_OPTIONS, this.businessRule().area),
  );
}
