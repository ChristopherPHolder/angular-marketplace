import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { COMPANY_INDUSTRY_OPTIONS } from '@marketplace/entities/company/model';
import {
  CompanyLabel,
  CompanyTitlePipe,
} from '@marketplace/entities/company/ui';
import { DelegatedAdminStore } from '@marketplace/identity/delegated-admin/data-access';
import {
  CompaniesWithoutAdminOptions,
  readCompaniesWithoutAdminOptions,
} from '../companies-without-admin-options';

/** Companies where nobody can manage accounts. */
@Component({
  selector: 'identity-companies-without-admin-widget',
  imports: [
    ChoicePipe,
    CompanyLabel,
    CompanyTitlePipe,
    DatePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './companies-without-admin-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((companies.hasValue() && !companies.value().items.length))`,
  },
})
export class CompaniesWithoutAdminWidget {
  private readonly widget = injectWidget<CompaniesWithoutAdminOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DelegatedAdminStore);
  protected readonly options = readCompaniesWithoutAdminOptions(
    this.widget.options,
  );
  protected readonly companies = this.store.list(() => ({
    sort: 'name',
    filters: { status: 'active' },
    pageSize: 60,
  }));
  protected readonly shown = computed(() => {
    const all = this.companies.hasValue()
      ? (this.companies.value()?.items ?? [])
      : [];
    const fitting = all.filter(({ managerId }) => !managerId);
    return (fitting.length ? fitting : all).slice(0, this.options.count);
  });
  protected readonly industryOptions = COMPANY_INDUSTRY_OPTIONS;
}
