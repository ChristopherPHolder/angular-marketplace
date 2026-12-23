import { Component, input, model } from '@angular/core';
import {
  ChoicePipe,
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { SortedBy } from '@marketplace/core/tables/ui';
import {
  SortHeader,
  Table,
  TableContainer,
} from '@marketplace/design-system/table';
import {
  POLICY_AREA_OPTIONS,
  Policy,
} from '@marketplace/entities/policy/model';
import { PolicyLabel } from '@marketplace/entities/policy/ui';
import { SellingPoliciesPageItem } from '../selling-policies-page-item/selling-policies-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'seller-success-selling-policies-page-table',
  imports: [
    ChoicePipe,
    DatePipe,
    NumberPipe,
    PolicyLabel,
    SellingPoliciesPageItem,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './selling-policies-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class SellingPoliciesPageTable {
  readonly items = input.required<readonly Policy[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly areaOptions = POLICY_AREA_OPTIONS;
}
