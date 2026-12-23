import { Component, inject } from '@angular/core';
import { ValidationRulesStore } from '@marketplace/catalog-ops/validation-rules/data-access';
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
import { CATEGORY_STATUSES } from '@marketplace/entities/category/model';
import { CategoryWays } from '@marketplace/entities/category/ui';
import { ValidationRulesPageTable } from '../validation-rules-page-table/validation-rules-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'position', label: 'Position: lowest first' },
  { value: '-position', label: 'Position: highest first' },
  { value: '-listings', label: 'Listings: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: CATEGORY_STATUSES, isMain: true },
];

/** Rules by category. */
@Component({
  selector: 'catalog-ops-validation-rules-page',
  imports: [
    CategoryWays,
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
    ValidationRulesPageTable,
  ],
  templateUrl: './validation-rules-page.html',
})
export class ValidationRulesPage {
  private readonly store = inject(ValidationRulesStore);

  protected readonly address = injectListAddress({
    sort: 'position',
    filters: ['status'],
  });
  protected readonly categories = this.store.categories(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Validation rules',
      description: 'Rules by category.',
      isPrivate: true,
    }));
  }
}
