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
  ProjectLoader,
  ProjectRepository,
} from '@marketplace/entities/project/data-access';
import { Project, ProjectDraft } from '@marketplace/entities/project/model';
import {
  ProjectCard,
  ProjectHighlight,
  ProjectInspector,
  ProjectLabel,
  ProjectTile,
  ProjectTitlePipe,
} from '@marketplace/entities/project/ui';

/** One record: project, the way it looks across the market. */
@Component({
  selector: 'records-project-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    ProjectCard,
    ProjectHighlight,
    ProjectInspector,
    ProjectLabel,
    ProjectTile,
    ProjectTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './project-record-page.html',
  styleUrl: './project-record-page.scss',
})
export class ProjectRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(ProjectRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.work.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(ProjectLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Project',
      description: 'One record: project.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Project>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<ProjectDraft>),
    );
    this.record.reload();
  }
}
