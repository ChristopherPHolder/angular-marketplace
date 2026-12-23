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
  WorkflowLoader,
  WorkflowRepository,
} from '@marketplace/entities/workflow/data-access';
import { Workflow, WorkflowDraft } from '@marketplace/entities/workflow/model';
import {
  WorkflowCard,
  WorkflowHighlight,
  WorkflowInspector,
  WorkflowLabel,
  WorkflowTitlePipe,
} from '@marketplace/entities/workflow/ui';

/** One record: workflow, the way it looks across the market. */
@Component({
  selector: 'records-workflow-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
    WorkflowCard,
    WorkflowHighlight,
    WorkflowInspector,
    WorkflowLabel,
    WorkflowTitlePipe,
  ],
  templateUrl: './workflow-record-page.html',
  styleUrl: './workflow-record-page.scss',
})
export class WorkflowRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(WorkflowRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.technology.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(WorkflowLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Workflow',
      description: 'One record: workflow.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Workflow>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<WorkflowDraft>),
    );
    this.record.reload();
  }
}
