import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Moment, Moments, StatusWay } from '@marketplace/core/processes/ui';
import { Link } from '@marketplace/design-system/link';
import {
  CASE_STATUSES,
  Case,
  CaseStatus,
} from '@marketplace/entities/case/model';
import { CaseTitlePipe } from '@marketplace/entities/case/ui';

/** What happens now, in words. */
const NEXT: Readonly<Partial<Record<CaseStatus, string>>> = {
  new: 'Somebody takes it on shortly.',
  open: 'We are on it.',
  waiting: 'We wait for your answer.',
};

/** Every state on its way, when it got there, and what happens next. */
@Component({
  selector: 'communication-case-status-view',
  imports: [CaseTitlePipe, Link, MarketLink, Moments, StatusWay, TextPipe],
  template: `<div class="head">
      <strong>{{ one() | caseTitle }}</strong>
      <a dsLink [coreMarketLink]="'communication/cases/case/' + one().id">{{
        'See the case' | text
      }}</a>
    </div>
    <core-status-way
      [status]="one().status"
      [statuses]="statuses"
      [way]="way"
    />
    @if (next(); as words) {
      <p>{{ words | text }}</p>
    }
    <core-moments [moments]="moments()" />`,
  styles: `
    .head {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: calc(var(--space) * 3);
      margin-block-end: calc(var(--space) * 3);
    }
    p {
      margin-block: calc(var(--space) * 3);
    }
  `,
})
export class CaseStatusView {
  readonly one = input.required<Case>();

  protected readonly statuses = CASE_STATUSES;
  protected readonly way: readonly CaseStatus[] = [
    'new',
    'open',
    'waiting',
    'solved',
    'closed',
  ];
  protected readonly next = computed(() => NEXT[this.one().status]);
  protected readonly moments = computed((): readonly Moment[] => [
    { label: 'Opened', at: this.one().openedAt },
    { label: 'Answer by', at: this.one().answerBy },
  ]);
}
