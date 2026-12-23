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
  Report,
  ReportStatus,
  reportTitle,
} from '@marketplace/entities/report/model';
import {
  ReportHighlight,
  ReportInspector,
  ReportLabel,
  ReportTile,
  ReportTitlePipe,
} from '@marketplace/entities/report/ui';
import { CommentaryStore } from '@marketplace/reporting/commentary/data-access';
import { ReportNotePageFacts } from '../report-note-page-facts/report-note-page-facts';
import { ReportNotePageStory } from '../report-note-page-story/report-note-page-story';

/** A report and the talk around it. */
@Component({
  selector: 'reporting-report-note-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    RecordHeading,
    ReportHighlight,
    ReportInspector,
    ReportLabel,
    ReportNotePageFacts,
    ReportNotePageStory,
    ReportTile,
    ReportTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './report-note-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class ReportNotePage {
  private readonly store = inject(CommentaryStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('reporting.commentary.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly report = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.report.hasValue() &&
    this.permissions.can('reporting.commentary.manage')
      ? this.store.steps(this.report.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const report = this.report.hasValue() ? this.report.value() : undefined;
      return {
        title: report ? reportTitle(report) : 'Report note',
        description: report?.summary,
        isPrivate: true,
      };
    });
  }

  protected async move(status: ReportStatus): Promise<void> {
    const report = this.report.value();
    if (!report) return;
    await this.moving.run(async () =>
      this.report.set(await this.store.move(report, status)),
    );
  }
  protected async save(changes: Partial<Report>): Promise<void> {
    const report = this.report.value();
    if (!report) return;
    await this.saving.run(async () =>
      this.report.set(await this.store.change(report.id, changes)),
    );
  }
}
