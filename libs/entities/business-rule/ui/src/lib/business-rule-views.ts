import { KindViews } from '@marketplace/core/kinds/util';
import {
  BusinessRule,
  BUSINESS_RULE_KIND,
} from '@marketplace/entities/business-rule/model';
import { BusinessRuleHighlight } from './business-rule-highlight/business-rule-highlight';

/** What only rules have, for the views and pages that all kinds share. */
export const BUSINESS_RULE_VIEWS: KindViews<BusinessRule> = {
  kind: BUSINESS_RULE_KIND,
  highlight: BusinessRuleHighlight,
};
