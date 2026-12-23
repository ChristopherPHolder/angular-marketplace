import { Component, inject } from '@angular/core';
import { CatalogsStore } from '@marketplace/contract-pricing/catalogs/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CompanyRow } from '@marketplace/entities/company/ui';
import {
  AccountsWithoutCatalogOptions,
  readAccountsWithoutCatalogOptions,
} from '../accounts-without-catalog-options';

/** Companies that should get their own selection. */
@Component({
  selector: 'contract-pricing-accounts-without-catalog-widget',
  imports: [
    Arrangement,
    CompanyRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './accounts-without-catalog-widget.html',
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
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((companies.hasValue() && !companies.value().items.length))`,
  },
})
export class AccountsWithoutCatalogWidget {
  private readonly widget = injectWidget<AccountsWithoutCatalogOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CatalogsStore);
  protected readonly options = readAccountsWithoutCatalogOptions(
    this.widget.options,
  );
  protected readonly companies = this.store.companies(() => ({
    sort: 'name',
    filters: { status: 'prospect' },
    pageSize: this.options.count,
  }));
}
