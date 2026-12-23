import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListFilters,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { ListFilter } from '@marketplace/core/tables/util';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  APPROVAL_RULE_STATUSES,
  APPROVAL_RULE_SUBJECT_OPTIONS,
} from '@marketplace/entities/approval-rule/model';
import { ApprovalRuleWays } from '@marketplace/entities/approval-rule/ui';
import { ApprovalRulesStore } from '@marketplace/organization/approval-rules/data-access';
import { ApprovalRulesPageTable } from '../approval-rules-page-table/approval-rules-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'name', label: 'From A to Z' },
  { value: 'threshold', label: 'Cheapest first' },
  { value: '-steps', label: 'Signatures needed: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  {
    name: 'status',
    label: 'Status',
    options: APPROVAL_RULE_STATUSES,
    isMain: true,
  },
  { name: 'subject', label: 'About', options: APPROVAL_RULE_SUBJECT_OPTIONS },
];

/** Every rule, what it covers and who approves. */
@Component({
  selector: 'organization-approval-rules-page',
  imports: [
    ApprovalRuleWays,
    ApprovalRulesPageTable,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './approval-rules-page.html',
})
export class ApprovalRulesPage {
  private readonly store = inject(ApprovalRulesStore);

  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status', 'subject'],
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Approval rules',
      description: 'Every rule, what it covers and who approves.',
      isPrivate: true,
    }));
  }
}
