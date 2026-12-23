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
import { Task, TaskStatus, taskTitle } from '@marketplace/entities/task/model';
import {
  TaskHighlight,
  TaskInspector,
  TaskLabel,
  TaskTile,
  TaskTitlePipe,
} from '@marketplace/entities/task/ui';
import { CorrectiveActionsStore } from '@marketplace/quality/corrective-actions/data-access';
import { CorrectiveActionPageFacts } from '../corrective-action-page-facts/corrective-action-page-facts';
import { CorrectiveActionPageStory } from '../corrective-action-page-story/corrective-action-page-story';

/** Root cause, steps and proof. */
@Component({
  selector: 'quality-corrective-action-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    CorrectiveActionPageFacts,
    CorrectiveActionPageStory,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TaskHighlight,
    TaskInspector,
    TaskLabel,
    TaskTile,
    TaskTitlePipe,
    TextPipe,
  ],
  templateUrl: './corrective-action-page.html',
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
export class CorrectiveActionPage {
  private readonly store = inject(CorrectiveActionsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('quality.corrective-actions.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly task = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const task = this.task.hasValue() ? this.task.value() : undefined;
    return [
      { label: 'Due', at: task?.dueAt },
      { label: 'Handed out', at: task?.createdAt },
      { label: 'Finished', at: task?.finishedAt },
    ];
  });
  protected readonly steps = computed(() =>
    this.task.hasValue() &&
    this.permissions.can('quality.corrective-actions.manage')
      ? this.store.steps(this.task.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const task = this.task.hasValue() ? this.task.value() : undefined;
      return {
        title: task ? taskTitle(task) : 'Corrective action',
        description: task?.note,
        isPrivate: true,
      };
    });
  }

  protected async move(status: TaskStatus): Promise<void> {
    const task = this.task.value();
    if (!task) return;
    await this.moving.run(async () =>
      this.task.set(await this.store.move(task, status)),
    );
  }
  protected async save(changes: Partial<Task>): Promise<void> {
    const task = this.task.value();
    if (!task) return;
    await this.saving.run(async () =>
      this.task.set(await this.store.change(task.id, changes)),
    );
  }
}
