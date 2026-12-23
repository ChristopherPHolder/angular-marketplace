import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { BusinessRule } from './business-rule';

/** From the start, unless asked otherwise. */
export const STANDARD_BUSINESS_RULE_SORT = 'priority';

/** The words one is found by. */
export function businessRuleWords(businessRule: BusinessRule): string {
  return [
    businessRule.name,
    businessRule.condition,
    businessRule.outcome,
    businessRule.ownerName,
  ]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectBusinessRules(
  businessRules: readonly BusinessRule[],
  {
    text = '',
    sort = STANDARD_BUSINESS_RULE_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<BusinessRule> {
  const { items, total } = searchWithin(
    businessRules,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    {
      text: businessRuleWords,
      values: (businessRule) => ({ ...businessRule }),
      pageSize,
    },
  );
  return { items, total, page, pageSize };
}
