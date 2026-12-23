import { Component, computed, inject } from '@angular/core';
import { RecordHistory } from '@marketplace/core/activity/ui';
import { RecordFields } from '@marketplace/core/activity/util';
import { ErrorMessage, LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageLayout, RecordHeading, Slot } from '@marketplace/core/layout/ui';
import {
  ChoicePipe,
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { Decision, DecisionForm } from '@marketplace/core/processes/ui';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  CLAIM_REASON_OPTIONS,
  CLAIM_STATUSES,
  isClaimOpen,
} from '@marketplace/entities/claim/model';
import { ClaimLabel } from '@marketplace/entities/claim/ui';
import { DisputesStore } from '@marketplace/operations/disputes/data-access';
import {
  DisputeDecision as SentDecision,
  suggestOutcome,
} from '@marketplace/operations/disputes/util';
import { BothSides } from '../both-sides/both-sides';
import { DisputeDecision } from '../dispute-decision/dispute-decision';
import { DisputeFacts } from '../dispute-facts/dispute-facts';
import { QUESTIONS } from './questions';

/** One claim: what both sides say, what we know, and who gets the money. */
@Component({
  selector: 'operations-dispute-page',
  imports: [
    BothSides,
    ChoicePipe,
    ClaimLabel,
    DatePipe,
    DecisionForm,
    DisputeDecision,
    DisputeFacts,
    ErrorMessage,
    Link,
    LoadFailure,
    LoadingState,
    MarketLink,
    MoneyPipe,
    PageLayout,
    RecordHeading,
    RecordHistory,
    Slot,
    TextPipe,
  ],
  templateUrl: './dispute-page.html',
  styleUrl: './dispute-page.scss',
})
export class DisputePage {
  private readonly store = inject(DisputesStore);
  private readonly permissions = inject(Permissions);

  protected readonly claim = this.store.one(injectRouteId());
  private readonly loaded = computed(() =>
    this.claim.hasValue() ? this.claim.value() : undefined,
  );
  protected readonly file = this.store.file(this.loaded);

  protected readonly isOpen = computed(() => {
    const claim = this.loaded();
    return !!claim && isClaimOpen(claim);
  });
  protected readonly canDecide = computed(() =>
    this.permissions.can('operations.disputes.manage'),
  );
  protected readonly canOpenOrders = computed(() =>
    this.permissions.can('operations.order-admin.view'),
  );
  protected readonly suggested = computed(() =>
    this.file.hasValue() ? suggestOutcome(this.file.value().facts) : undefined,
  );

  protected readonly questions = QUESTIONS;
  protected readonly reasons = CLAIM_REASON_OPTIONS;
  protected readonly fields: RecordFields = {
    status: { label: 'Status', options: CLAIM_STATUSES },
    answerBy: 'Answer by',
    decision: 'Decision',
  };

  protected readonly deciding = new Attempt();
  protected readonly asking = new Attempt();

  protected decide(decision: SentDecision): void {
    const claim = this.loaded();
    if (claim) {
      void this.deciding.run(() => this.store.decide(claim, decision));
    }
  }

  protected ask({ value, words = '' }: Decision<'buyer' | 'seller'>): void {
    const claim = this.loaded();
    if (claim) void this.asking.run(() => this.store.ask(claim, value, words));
  }
}
