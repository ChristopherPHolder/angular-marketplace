import { Component, input, model } from '@angular/core';
import {
  ChoicePipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { SortedBy } from '@marketplace/core/tables/ui';
import {
  SortHeader,
  Table,
  TableContainer,
} from '@marketplace/design-system/table';
import {
  COMPANY_INDUSTRY_OPTIONS,
  Company,
} from '@marketplace/entities/company/model';
import { CompanyLabel } from '@marketplace/entities/company/ui';
import { CustomerPricesPageItem } from '../customer-prices-page-item/customer-prices-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'contract-pricing-customer-prices-page-table',
  imports: [
    ChoicePipe,
    CompanyLabel,
    CustomerPricesPageItem,
    DatePipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './customer-prices-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class CustomerPricesPageTable {
  readonly items = input.required<readonly Company[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly industryOptions = COMPANY_INDUSTRY_OPTIONS;
}
