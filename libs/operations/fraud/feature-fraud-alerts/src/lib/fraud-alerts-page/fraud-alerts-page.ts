import { Component, computed, inject } from '@angular/core';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { Session } from '@marketplace/core/session/util';
import { RecordTable, TableCell } from '@marketplace/core/tables/ui';
import {
  ListFilter,
  TableColumn,
  pageOf,
  readTableSort,
  sortRows,
} from '@marketplace/core/tables/util';
import { Badge } from '@marketplace/design-system/badge';
import { Link } from '@marketplace/design-system/link';
import { Meter } from '@marketplace/design-system/meter';
import { FraudStore } from '@marketplace/operations/fraud/data-access';
import {
  FRAUD_CASE_STATUSES,
  FraudCase,
} from '@marketplace/operations/fraud/util';

const FILTERS: readonly ListFilter[] = [
  {
    name: 'status',
    label: 'Status',
    isMain: true,
    options: FRAUD_CASE_STATUSES,
  },
  {
    name: 'whose',
    label: 'Whose',
    options: [
      { value: 'nobody', label: 'Nobody’s yet' },
      { value: 'mine', label: 'Mine' },
    ],
  },
];

const COLUMNS: readonly TableColumn<FraudCase>[] = [
  { key: 'name', label: 'Account', value: ({ name }) => name },
  {
    key: 'score',
    label: 'Risk',
    value: ({ score }) => score,
    isSortable: true,
  },
  { key: 'why', label: 'Why', value: ({ hits }) => hits[0]?.name },
  {
    key: 'atStake',
    label: 'Still to stop',
    value: ({ atStake }) => atStake.amount,
    align: 'end',
    isSortable: true,
  },
  {
    key: 'lastPaymentAt',
    label: 'Last payment',
    value: ({ lastPaymentAt }) => lastPaymentAt,
    isSortable: true,
  },
  { key: 'who', label: 'Who', value: ({ handledByName }) => handledByName },
];

/** Accounts our rules found, one line each, the worst first. */
@Component({
  selector: 'operations-fraud-alerts-page',
  imports: [
    Badge,
    DatePipe,
    Link,
    MarketLink,
    Meter,
    MoneyPipe,
    PageHeading,
    PageLayout,
    RecordTable,
    Slot,
    TableCell,
    TextPipe,
  ],
  templateUrl: './fraud-alerts-page.html',
  styleUrl: './fraud-alerts-page.scss',
})
export class FraudAlertsPage {
  private readonly store = inject(FraudStore);
  private readonly session = inject(Session);
  private readonly permissions = inject(Permissions);

  protected readonly fields = FILTERS;
  protected readonly columns = COLUMNS;
  protected readonly address = injectListAddress({
    sort: '-score',
    filters: ['status', 'whose'],
  });
  protected readonly cases = this.store.cases();
  protected readonly canDecide = computed(() =>
    this.permissions.can('operations.fraud.manage'),
  );

  protected readonly page = computed(() => {
    if (!this.cases.hasValue()) return undefined;
    const { status, whose } = this.address.filters();
    const me = this.session.user()?.id;
    const words = this.address.text().toLocaleLowerCase();
    const found = this.cases
      .value()
      .filter(
        (one) =>
          (!status || one.status === status) &&
          (whose !== 'mine' || one.handledById === me) &&
          (whose !== 'nobody' || !one.handledById) &&
          one.name.toLocaleLowerCase().includes(words),
      );
    return pageOf(
      sortRows(found, COLUMNS, readTableSort(this.address.sort())),
      this.address.request(),
    );
  });
  protected readonly rows = computed(() => this.page()?.items ?? []);

  protected readonly idOf = ({ id }: FraudCase): string => id;
  protected readonly statusOf = ({ status }: FraudCase) =>
    FRAUD_CASE_STATUSES.find(({ value }) => value === status) ??
    FRAUD_CASE_STATUSES[0];
}
