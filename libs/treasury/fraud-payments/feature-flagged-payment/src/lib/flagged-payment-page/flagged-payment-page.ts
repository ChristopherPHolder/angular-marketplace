import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  AbuseReport,
  AbuseReportStatus,
  abuseReportTitle,
} from '@marketplace/entities/abuse-report/model';
import {
  AbuseReportHighlight,
  AbuseReportInspector,
  AbuseReportLabel,
  AbuseReportTile,
  AbuseReportTitlePipe,
} from '@marketplace/entities/abuse-report/ui';
import { FraudPaymentsStore } from '@marketplace/treasury/fraud-payments/data-access';
import { FlaggedPaymentPageFacts } from '../flagged-payment-page-facts/flagged-payment-page-facts';
import { FlaggedPaymentPageStory } from '../flagged-payment-page-story/flagged-payment-page-story';

/** Why it was flagged and what was done. */
@Component({
  selector: 'treasury-flagged-payment-page',
  imports: [
    AbuseReportHighlight,
    AbuseReportInspector,
    AbuseReportLabel,
    AbuseReportTile,
    AbuseReportTitlePipe,
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    FlaggedPaymentPageFacts,
    FlaggedPaymentPageStory,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './flagged-payment-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class FlaggedPaymentPage {
  private readonly store = inject(FraudPaymentsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('treasury.fraud-payments.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly abuseReport = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.abuseReport.hasValue() &&
    this.permissions.can('treasury.fraud-payments.manage')
      ? this.store.steps(this.abuseReport.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const abuseReport = this.abuseReport.hasValue()
        ? this.abuseReport.value()
        : undefined;
      return {
        title: abuseReport ? abuseReportTitle(abuseReport) : 'Flagged payment',
        description: abuseReport?.description,
        isPrivate: true,
      };
    });
  }

  protected async move(status: AbuseReportStatus): Promise<void> {
    const abuseReport = this.abuseReport.value();
    if (!abuseReport) return;
    await this.moving.run(async () =>
      this.abuseReport.set(await this.store.move(abuseReport, status)),
    );
  }
  protected async save(changes: Partial<AbuseReport>): Promise<void> {
    const abuseReport = this.abuseReport.value();
    if (!abuseReport) return;
    await this.saving.run(async () =>
      this.abuseReport.set(await this.store.change(abuseReport.id, changes)),
    );
  }
}
