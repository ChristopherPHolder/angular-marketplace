import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { Alert } from '@marketplace/design-system/alert';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  AbuseReportLoader,
  AbuseReportRepository,
} from '@marketplace/entities/abuse-report/data-access';
import {
  AbuseReport,
  AbuseReportDraft,
} from '@marketplace/entities/abuse-report/model';
import {
  AbuseReportCard,
  AbuseReportHighlight,
  AbuseReportInspector,
  AbuseReportLabel,
  AbuseReportTile,
  AbuseReportTitlePipe,
} from '@marketplace/entities/abuse-report/ui';

/** One record: report, the way it looks across the market. */
@Component({
  selector: 'records-abuse-report-record-page',
  imports: [
    AbuseReportCard,
    AbuseReportHighlight,
    AbuseReportInspector,
    AbuseReportLabel,
    AbuseReportTile,
    AbuseReportTitlePipe,
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './abuse-report-record-page.html',
  styleUrl: './abuse-report-record-page.scss',
})
export class AbuseReportRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(AbuseReportRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.governance.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(AbuseReportLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Report',
      description: 'One record: report.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<AbuseReport>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<AbuseReportDraft>),
    );
    this.record.reload();
  }
}
