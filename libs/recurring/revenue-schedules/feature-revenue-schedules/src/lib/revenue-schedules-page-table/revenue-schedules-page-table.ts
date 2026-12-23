import { Component, input, model } from '@angular/core';
import {
  ChoicePipe,
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { SortedBy } from '@marketplace/core/tables/ui';
import {
  SortHeader,
  Table,
  TableContainer,
} from '@marketplace/design-system/table';
import {
  SUBSCRIPTION_PERIOD_OPTIONS,
  Subscription,
} from '@marketplace/entities/subscription/model';
import { SubscriptionLabel } from '@marketplace/entities/subscription/ui';
import { RevenueSchedulesPageItem } from '../revenue-schedules-page-item/revenue-schedules-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'recurring-revenue-schedules-page-table',
  imports: [
    ChoicePipe,
    DatePipe,
    MoneyPipe,
    RevenueSchedulesPageItem,
    SortHeader,
    SortedBy,
    SubscriptionLabel,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './revenue-schedules-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class RevenueSchedulesPageTable {
  readonly items = input.required<readonly Subscription[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly periodOptions = SUBSCRIPTION_PERIOD_OPTIONS;
}
