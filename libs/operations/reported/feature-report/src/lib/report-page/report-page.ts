import { Component, computed, inject } from '@angular/core';
import { RecordHistory } from '@marketplace/core/activity/ui';
import { RecordFields } from '@marketplace/core/activity/util';
import { ErrorMessage, LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { KindLabel } from '@marketplace/core/kinds/ui';
import { PageLayout, RecordHeading, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import {
  Decision,
  DecisionChoice,
  DecisionForm,
  TakenBy,
} from '@marketplace/core/processes/ui';
import { Session } from '@marketplace/core/session/util';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  ABUSE_REPORT_KIND,
  ABUSE_REPORT_STATUSES,
} from '@marketplace/entities/abuse-report/model';
import { ReportedStore } from '@marketplace/operations/reported/data-access';
import {
  Measure,
  measuresFor,
  reasonsFor,
} from '@marketplace/operations/reported/util';
import { ReportedThing } from '../reported-thing/reported-thing';
import { SaidAbout } from '../said-about/said-about';

const LABELS: Readonly<Record<Measure, string>> = {
  'take-down': 'Take it down',
  block: 'Block the account',
  warn: 'Warn them',
  nothing: 'Nothing wrong with it',
};

/** Everything people said about one thing, the thing itself, and the decision. */
@Component({
  selector: 'operations-report-page',
  imports: [
    DecisionForm,
    ErrorMessage,
    KindLabel,
    LoadFailure,
    LoadingState,
    PageLayout,
    RecordHeading,
    RecordHistory,
    ReportedThing,
    SaidAbout,
    Slot,
    TakenBy,
    TextPipe,
  ],
  templateUrl: './report-page.html',
  styleUrl: './report-page.scss',
})
export class ReportPage {
  protected readonly abuseReportKind = ABUSE_REPORT_KIND;
  private readonly store = inject(ReportedStore);
  private readonly session = inject(Session);
  private readonly permissions = inject(Permissions);

  protected readonly id = injectRouteId();
  protected readonly case = this.store.case(this.id);
  private readonly loaded = computed(() =>
    this.case.hasValue() ? this.case.value() : undefined,
  );
  protected readonly thing = this.store.thing(this.loaded);
  protected readonly records = this.store.records(this.loaded);

  protected readonly canDecide = computed(() =>
    this.permissions.can('operations.reported.manage'),
  );
  protected readonly isMine = computed(
    () => this.loaded()?.handledById === this.session.user()?.id,
  );
  protected readonly choices = computed(
    (): readonly DecisionChoice<Measure>[] => {
      const { subject = 'listing', reasons = [] } = this.loaded() ?? {};
      return measuresFor(subject, this.store.may()).map((value) => ({
        value,
        label: LABELS[value],
        variant:
          value === 'nothing'
            ? 'secondary'
            : value === 'warn'
              ? 'primary'
              : 'danger',
        reasons: reasonsFor(value),
        likely: reasons[0]?.reason,
      }));
    },
  );
  protected readonly fields: RecordFields = {
    status: { label: 'Status', options: ABUSE_REPORT_STATUSES },
    decision: 'Decision',
    priority: 'Priority',
  };

  protected readonly taking = new Attempt();
  protected readonly deciding = new Attempt();

  protected take(): void {
    const one = this.loaded();
    if (one) void this.taking.run(() => this.store.take(one));
  }

  protected decide({ value, words }: Decision<Measure>): void {
    const one = this.loaded();
    if (one) void this.deciding.run(() => this.store.decide(one, value, words));
  }
}
