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
  WorkflowRunLoader,
  WorkflowRunRepository,
} from '@marketplace/entities/workflow-run/data-access';
import {
  WorkflowRun,
  WorkflowRunDraft,
} from '@marketplace/entities/workflow-run/model';
import {
  WorkflowRunCard,
  WorkflowRunHighlight,
  WorkflowRunInspector,
  WorkflowRunLabel,
  WorkflowRunTitlePipe,
} from '@marketplace/entities/workflow-run/ui';

/** One record: run, the way it looks across the market. */
@Component({
  selector: 'records-workflow-run-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
    WorkflowRunCard,
    WorkflowRunHighlight,
    WorkflowRunInspector,
    WorkflowRunLabel,
    WorkflowRunTitlePipe,
  ],
  templateUrl: './workflow-run-record-page.html',
  styleUrl: './workflow-run-record-page.scss',
})
export class WorkflowRunRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(WorkflowRunRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.technology.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(WorkflowRunLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Run',
      description: 'One record: run.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<WorkflowRun>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<WorkflowRunDraft>),
    );
    this.record.reload();
  }
}
