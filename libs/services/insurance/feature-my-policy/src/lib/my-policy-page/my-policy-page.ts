import { Component, computed, inject, signal } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  PageHeading,
  PageLayout,
  PageSection,
  Slot,
} from '@marketplace/core/layout/ui';
import {
  AmountPipe,
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { List, ListItem } from '@marketplace/design-system/list';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import {
  DamageReport,
  InsuranceStore,
} from '@marketplace/services/insurance/data-access';
import {
  CoverComparison,
  DamageForm,
} from '@marketplace/services/insurance/ui';
import { addMonths, toDay } from '@marketplace/toolkit/dates';

/** An insurance somebody has: what it covers, until when, and what happened. */
@Component({
  selector: 'services-my-policy-page',
  imports: [
    Alert,
    AmountPipe,
    Button,
    CoverComparison,
    DamageForm,
    DatePipe,
    List,
    ListItem,
    LoadFailure,
    LoadingState,
    MarketLink,
    MoneyPipe,
    PageHeading,
    PageLayout,
    PageSection,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './my-policy-page.html',
  styleUrl: './my-policy-page.scss',
})
export class MyPolicyPage {
  private readonly store = inject(InsuranceStore);
  private readonly id = injectRouteId();

  protected readonly today = toDay(new Date());
  protected readonly found = this.store.offer(this.id);
  protected readonly offer = computed(() =>
    this.found.hasValue() ? this.found.value() : undefined,
  );
  private readonly file = this.store.policy(() =>
    this.offer()?.status === 'accepted' ? this.offer()?.id : undefined,
  );
  protected readonly policy = computed(() =>
    this.file.hasValue() ? this.file.value() : undefined,
  );
  /** It runs for a year, and another one if nobody ends it. */
  protected readonly renewsOn = computed(() => {
    const from = this.offer()?.createdAt.slice(0, 10);
    if (!from) return '';
    let day = addMonths(from, 12);
    while (day <= this.today) day = addMonths(day, 12);
    return day;
  });
  protected readonly failure = computed(
    () => this.found.error() ?? this.file.error(),
  );
  protected readonly isReporting = signal(false);
  protected readonly sending = new Attempt();

  constructor() {
    describePage(() => ({
      title: this.offer()?.title ?? 'My policy',
      description:
        'What is covered, what it costs, and what to do when something happened.',
      isPrivate: true,
    }));
  }

  protected reload(): void {
    this.found.reload();
    this.file.reload();
  }

  protected async report(damage: DamageReport): Promise<void> {
    const wasSent = await this.sending.run(async () => {
      this.file.set(await this.store.report(this.id() ?? '', damage));
    });
    if (wasSent) this.isReporting.set(false);
  }
}
