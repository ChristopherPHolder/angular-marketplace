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
import { PaymentTermsPageItem } from '../payment-terms-page-item/payment-terms-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'organization-payment-terms-page-table',
  imports: [
    ChoicePipe,
    CompanyLabel,
    DatePipe,
    PaymentTermsPageItem,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './payment-terms-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class PaymentTermsPageTable {
  readonly items = input.required<readonly Company[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly industryOptions = COMPANY_INDUSTRY_OPTIONS;
}
