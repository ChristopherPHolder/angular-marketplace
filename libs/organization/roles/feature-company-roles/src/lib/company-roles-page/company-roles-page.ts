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
import { ROLE_STATUSES } from '@marketplace/entities/role/model';
import { RoleWays } from '@marketplace/entities/role/ui';
import { RolesStore } from '@marketplace/organization/roles/data-access';
import { CompanyRolesPageTable } from '../company-roles-page-table/company-roles-page-table';

const ORDERS: readonly ListOrder[] = [{ value: 'name', label: 'From A to Z' }];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: ROLE_STATUSES, isMain: true },
];

/** Every role and how many people have it. */
@Component({
  selector: 'organization-company-roles-page',
  imports: [
    CompanyRolesPageTable,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    RoleWays,
    Slot,
    TextPipe,
  ],
  templateUrl: './company-roles-page.html',
})
export class CompanyRolesPage {
  private readonly store = inject(RolesStore);

  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status'],
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Company roles',
      description: 'Every role and how many people have it.',
      isPrivate: true,
    }));
  }
}
