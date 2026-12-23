import { Component, computed, inject } from '@angular/core';
import { RecordHistory } from '@marketplace/core/activity/ui';
import { RecordFields } from '@marketplace/core/activity/util';
import { Score, ScorePart } from '@marketplace/core/charts/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageLayout, RecordHeading, Slot } from '@marketplace/core/layout/ui';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import {
  Decision,
  DecisionForm,
  TakenBy,
} from '@marketplace/core/processes/ui';
import { Session } from '@marketplace/core/session/util';
import { Badge } from '@marketplace/design-system/badge';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { USER_STATUSES } from '@marketplace/entities/user/model';
import { FraudStore } from '@marketplace/operations/fraud/data-access';
import {
  FRAUD_CASE_STATUSES,
  FraudFile,
  FraudVerdict,
} from '@marketplace/operations/fraud/util';
import { ConnectedAccounts } from '../connected-accounts/connected-accounts';
import { ScoredPayments } from '../scored-payments/scored-payments';
import { VERDICTS } from './verdicts';

/** One account: what speaks against it, whom it is connected with, and what to do. */
@Component({
  selector: 'operations-fraud-case-page',
  imports: [
    Badge,
    ConnectedAccounts,
    DatePipe,
    DecisionForm,
    LoadFailure,
    LoadingState,
    PageLayout,
    RecordHeading,
    RecordHistory,
    Score,
    ScoredPayments,
    Slot,
    TakenBy,
    TextPipe,
  ],
  templateUrl: './fraud-case-page.html',
  styleUrl: './fraud-case-page.scss',
})
export class FraudCasePage {
  private readonly store = inject(FraudStore);
  private readonly permissions = inject(Permissions);
  private readonly session = inject(Session);
  private readonly texts = inject(Texts);

  private readonly id = injectRouteId();
  protected readonly file = this.store.file(this.id);

  protected readonly canDecide = computed(() =>
    this.permissions.can('operations.fraud.manage'),
  );
  protected readonly status = computed(() => {
    const status = this.file.hasValue() ? this.file.value().status : 'open';
    return (
      FRAUD_CASE_STATUSES.find(({ value }) => value === status) ??
      FRAUD_CASE_STATUSES[0]
    );
  });
  protected readonly isMine = computed(
    () =>
      this.file.hasValue() &&
      this.file.value().handledById === this.session.user()?.id,
  );
  protected readonly verdict = computed(() => {
    const score = this.file.hasValue() ? this.file.value().score : 0;
    if (score >= 70) return 'A lot speaks against it';
    return score >= 30 ? 'Some of it looks odd' : 'Nothing looks wrong';
  });
  protected readonly parts = computed((): readonly ScorePart[] =>
    this.file.hasValue()
      ? this.file.value().hits.map(({ name, points }) => ({
          name,
          share: points,
          text: this.texts.text('{points} points', { points }),
        }))
      : [],
  );

  protected readonly verdicts = VERDICTS;
  protected readonly fields: RecordFields = {
    status: { label: 'Status', options: USER_STATUSES },
    email: 'Email',
    phone: 'Phone',
    city: 'City',
  };
  protected readonly taking = new Attempt();
  protected readonly deciding = new Attempt();

  protected take(isMine: boolean): void {
    void this.change(this.taking, (id) =>
      isMine ? this.store.take(id) : this.store.giveBack(id),
    );
  }

  protected decide({ value, words = '' }: Decision<FraudVerdict>): void {
    void this.change(this.deciding, (id) =>
      this.store.decide(id, { verdict: value, reason: words }),
    );
  }

  /** What comes back is only shown while it is still about the open account. */
  private async change(
    attempt: Attempt,
    work: (id: string) => Promise<FraudFile>,
  ): Promise<void> {
    const id = this.id();
    if (!id) return;
    await attempt.run(async () => {
      const file = await work(id);
      if (this.id() === id) this.file.set(file);
    });
  }
}
