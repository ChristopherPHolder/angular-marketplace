import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Moment, Moments } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { taskTitle } from '@marketplace/entities/task/model';
import {
  TaskHighlight,
  TaskInspector,
  TaskLabel,
  TaskTile,
  TaskTitlePipe,
} from '@marketplace/entities/task/ui';
import { SupplierChangesStore } from '@marketplace/sourcing/supplier-changes/data-access';
import { ChangeRequestPageFacts } from '../change-request-page-facts/change-request-page-facts';
import { ChangeRequestPageStory } from '../change-request-page-story/change-request-page-story';

/** What should change, what it was and who checks it. */
@Component({
  selector: 'sourcing-change-request-page',
  imports: [
    ActionsMenu,
    Arrangement,
    ChangeRequestPageFacts,
    ChangeRequestPageStory,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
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
  templateUrl: './change-request-page.html',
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
export class ChangeRequestPage {
  private readonly store = inject(SupplierChangesStore);

  protected readonly id = injectRouteId();
  protected readonly task = this.store.task(this.id);
  private readonly around = this.store.tasks(() => ({ pageSize: 5 }));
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

  constructor() {
    describePage(() => {
      const task = this.task.hasValue() ? this.task.value() : undefined;
      return {
        title: task ? taskTitle(task) : 'Change request',
        description: task?.note,
        isPrivate: true,
      };
    });
  }
}
