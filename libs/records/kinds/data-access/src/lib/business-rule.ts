import {
  BusinessRuleLoader,
  BusinessRuleRepository,
} from '@marketplace/entities/business-rule/data-access';
import {
  BUSINESS_RULE_AREA_OPTIONS,
  BUSINESS_RULE_STATUSES,
  BusinessRule,
  businessRuleTitle,
} from '@marketplace/entities/business-rule/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load rules, and what is worth knowing about each. */
export const businessRuleData = recordData<BusinessRule>({
  loader: BusinessRuleLoader,
  repository: BusinessRuleRepository,
  label: 'Rule',
  failed: 'We couldn’t load the rules',
  titleOf: businessRuleTitle,
  sort: 'priority',
  statuses: BUSINESS_RULE_STATUSES,
  choices: { status: BUSINESS_RULE_STATUSES, area: BUSINESS_RULE_AREA_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'area', label: 'Area', kind: 'choice' },
    { name: 'validFrom', label: 'Valid from', kind: 'date' },
  ],
});
