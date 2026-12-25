import { Component, computed, inject, signal } from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import { choiceIn } from '@marketplace/core/kinds/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import {
  ChoicePipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { Session } from '@marketplace/core/session/util';
import { RecordTable, TableCell } from '@marketplace/core/tables/ui';
import {
  ListFilter,
  NOTHING_SELECTED,
  TableColumn,
  pageOf,
} from '@marketplace/core/tables/util';
import { Alert } from '@marketplace/design-system/alert';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import { Link } from '@marketplace/design-system/link';
import {
  ABUSE_REPORT_PRIORITY_OPTIONS,
  ABUSE_REPORT_REASON_OPTIONS,
  ABUSE_REPORT_SUBJECT_OPTIONS,
} from '@marketplace/entities/abuse-report/model';
import { ReportedStore } from '@marketplace/operations/reported/data-access';
import {
  ReportCase,
  toReportCases,
} from '@marketplace/operations/reported/util';

const FILTERS: readonly ListFilter[] = [
  {
    name: 'whose',
    label: 'Whose',
    isMain: true,
    options: [
      { value: 'nobody', label: 'Nobody’s yet' },
      { value: 'mine', label: 'Mine' },
      { value: 'over', label: 'Done' },
    ],
  },
  {
    name: 'subject',
    label: 'About a',
    options: ABUSE_REPORT_SUBJECT_OPTIONS,
  },
  {
    name: 'reason',
    label: 'Because of',
    options: ABUSE_REPORT_REASON_OPTIONS,
  },
];

const COLUMNS: readonly TableColumn<ReportCase>[] = [
  { key: 'what', label: 'What', value: ({ name }) => name },
  { key: 'why', label: 'Why', value: ({ reasons }) => reasons[0]?.reason },
  {
    key: 'people',
    label: 'People',
    value: ({ people }) => people,
    align: 'end',
  },
  { key: 'since', label: 'Since', value: ({ first }) => first.reportedAt },
  { key: 'who', label: 'Who', value: ({ handledByName }) => handledByName },
];

/** Everything people reported, one line for each thing, the urgent ones first. */
@Component({
  selector: 'operations-reports-page',
  imports: [
    Alert,
    Badge,
    Button,
    ChoicePipe,
    DatePipe,
    Link,
    MarketLink,
    PageHeading,
    PageLayout,
    RecordTable,
    Slot,
    TableCell,
    TextPipe,
  ],
  templateUrl: './reports-page.html',
  styleUrl: './reports-page.scss',
})
export class ReportsPage {
  private readonly store = inject(ReportedStore);
  private readonly session = inject(Session);
  private readonly permissions = inject(Permissions);

  protected readonly fields = FILTERS;
  protected readonly columns = COLUMNS;
  protected readonly reasons = ABUSE_REPORT_REASON_OPTIONS;
  protected readonly address = injectListAddress({
    sort: '',
    filters: ['whose', 'subject', 'reason'],
    pageSize: 25,
  });
  protected readonly isOver = computed(
    () => this.address.filters().whose === 'over',
  );
  protected readonly reports = this.store.list(this.isOver);
  protected readonly canDecide = computed(() =>
    this.permissions.can('operations.reported.manage'),
  );

  private readonly all = computed(() =>
    this.reports.hasValue() ? toReportCases(this.reports.value().items) : [],
  );
  private readonly found = computed(() => {
    const { whose, subject, reason } = this.address.filters();
    const me = this.session.user()?.id;
    const words = this.address.text().toLocaleLowerCase();
    return this.all().filter(
      (one) =>
        (whose !== 'mine' || one.handledById === me) &&
        (whose !== 'nobody' || !one.handledById) &&
        (!subject || one.subject === subject) &&
        (!reason || one.reasons.some((all) => all.reason === reason)) &&
        `${one.name} ${one.first.description}`
          .toLocaleLowerCase()
          .includes(words),
    );
  });
  protected readonly page = computed(() =>
    this.reports.hasValue()
      ? pageOf(this.found(), this.address.request())
      : undefined,
  );
  protected readonly cases = computed(() => this.page()?.items ?? []);

  protected readonly selected = signal(NOTHING_SELECTED);
  private readonly chosen = computed(() =>
    this.cases().filter((one) => this.selected().has(this.idOf(one))),
  );
  protected readonly changing = new Attempt();

  protected readonly idOf = ({ first }: ReportCase): string => first.id;
  protected readonly nameOf = ({ name }: ReportCase): string => name;
  protected readonly subjectOf = ({ subject }: ReportCase) =>
    choiceIn(ABUSE_REPORT_SUBJECT_OPTIONS, subject);
  protected readonly priorityOf = ({ priority }: ReportCase) =>
    choiceIn(ABUSE_REPORT_PRIORITY_OPTIONS, priority);

  protected takeChosen(): Promise<void> {
    return this.change(async () => {
      await Promise.all(this.chosen().map((one) => this.store.take(one)));
    });
  }

  protected dismissChosen(): Promise<void> {
    return this.change(() => this.store.dismiss(this.chosen()));
  }

  private async change(work: () => Promise<void>): Promise<void> {
    if (await this.changing.run(work)) this.selected.set(NOTHING_SELECTED);
  }
}
