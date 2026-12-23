import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { ApprovalRule } from './approval-rule';

/** From the start, unless asked otherwise. */
export const STANDARD_APPROVAL_RULE_SORT = 'name';

/** The words one is found by. */
export function approvalRuleWords(approvalRule: ApprovalRule): string {
  return [
    approvalRule.name,
    approvalRule.approverName,
    approvalRule.companyName,
  ]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectApprovalRules(
  approvalRules: readonly ApprovalRule[],
  {
    text = '',
    sort = STANDARD_APPROVAL_RULE_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<ApprovalRule> {
  const { items, total } = searchWithin(
    approvalRules,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    {
      text: approvalRuleWords,
      values: (approvalRule) => ({ ...approvalRule }),
      pageSize,
    },
  );
  return { items, total, page, pageSize };
}
