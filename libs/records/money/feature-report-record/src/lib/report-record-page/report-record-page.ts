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
  ReportLoader,
  ReportRepository,
} from '@marketplace/entities/report/data-access';
import { Report, ReportDraft } from '@marketplace/entities/report/model';
import {
  ReportCard,
  ReportHighlight,
  ReportInspector,
  ReportLabel,
  ReportTile,
  ReportTitlePipe,
} from '@marketplace/entities/report/ui';

/** One record: report, the way it looks across the market. */
@Component({
  selector: 'records-report-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    ReportCard,
    ReportHighlight,
    ReportInspector,
    ReportLabel,
    ReportTile,
    ReportTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './report-record-page.html',
  styleUrl: './report-record-page.scss',
})
export class ReportRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(ReportRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.money.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(ReportLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Report',
      description: 'One record: report.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Report>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<ReportDraft>),
    );
    this.record.reload();
  }
}
