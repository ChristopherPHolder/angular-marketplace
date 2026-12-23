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
import { Moment, Moments, NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  Project,
  ProjectStatus,
  projectTitle,
} from '@marketplace/entities/project/model';
import {
  ProjectHighlight,
  ProjectInspector,
  ProjectLabel,
  ProjectTile,
  ProjectTitlePipe,
} from '@marketplace/entities/project/ui';
import { HomeStore } from '@marketplace/projects/home/data-access';
import { ProjectPagePageFacts } from '../project-page-page-facts/project-page-page-facts';
import { ProjectPagePageStory } from '../project-page-page-story/project-page-page-story';

/** Goal, team, dates and where it stands. */
@Component({
  selector: 'projects-project-page-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    NextSteps,
    PageLayout,
    ProjectHighlight,
    ProjectInspector,
    ProjectLabel,
    ProjectPagePageFacts,
    ProjectPagePageStory,
    ProjectTile,
    ProjectTitlePipe,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './project-page-page.html',
  styles: `
    section {
      margin-block-start: calc(var(--space) * 8);
    }
    section:first-child {
      margin-block-start: 0;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class ProjectPagePage {
  private readonly store = inject(HomeStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('projects.home.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly project = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const project = this.project.hasValue() ? this.project.value() : undefined;
    return [
      { label: 'Starts', at: project?.startsAt },
      { label: 'Due', at: project?.dueAt },
    ];
  });
  protected readonly steps = computed(() =>
    this.project.hasValue() && this.permissions.can('projects.home.manage')
      ? this.store.steps(this.project.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const project = this.project.hasValue()
        ? this.project.value()
        : undefined;
      return {
        title: project ? projectTitle(project) : 'Project page',
        description: project?.summary,
        isPrivate: true,
      };
    });
  }

  protected async move(status: ProjectStatus): Promise<void> {
    const project = this.project.value();
    if (!project) return;
    await this.moving.run(async () =>
      this.project.set(await this.store.move(project, status)),
    );
  }
  protected async save(changes: Partial<Project>): Promise<void> {
    const project = this.project.value();
    if (!project) return;
    await this.saving.run(async () =>
      this.project.set(await this.store.change(project.id, changes)),
    );
  }
}
