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
  BUSINESS_RULE_AREA_OPTIONS,
  BUSINESS_RULE_STATUSES,
} from '@marketplace/entities/business-rule/model';
import { BusinessRuleWays } from '@marketplace/entities/business-rule/ui';
import { RuleLibraryStore } from '@marketplace/rules-engine/rule-library/data-access';
import { RuleTemplatesPageTable } from '../rule-templates-page-table/rule-templates-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'priority', label: 'Order: lowest first' },
  { value: '-priority', label: 'Order: highest first' },
  { value: '-matches', label: 'Applied: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  {
    name: 'status',
    label: 'Status',
    options: BUSINESS_RULE_STATUSES,
    isMain: true,
  },
  { name: 'area', label: 'Area', options: BUSINESS_RULE_AREA_OPTIONS },
];

/** Ready-made rules to start from. */
@Component({
  selector: 'rules-engine-rule-templates-page',
  imports: [
    BusinessRuleWays,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    RuleTemplatesPageTable,
    Slot,
    TextPipe,
  ],
  templateUrl: './rule-templates-page.html',
})
export class RuleTemplatesPage {
  private readonly store = inject(RuleLibraryStore);

  protected readonly address = injectListAddress({
    sort: 'priority',
    filters: ['status', 'area'],
  });
  protected readonly businessRules = this.store.businessRules(
    this.address.request,
  );
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Rule templates',
      description: 'Ready-made rules to start from.',
      isPrivate: true,
    }));
  }
}
