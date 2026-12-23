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
import { PeakReadinessStore } from '@marketplace/fulfilment/peak-readiness/data-access';
import { PeakPlanPageFacts } from '../peak-plan-page-facts/peak-plan-page-facts';
import { PeakPlanPageStory } from '../peak-plan-page-story/peak-plan-page-story';

/** Expected volume, capacity and open jobs. */
@Component({
  selector: 'fulfilment-peak-plan-page',
  imports: [
    ActionsMenu,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    PageLayout,
    PeakPlanPageFacts,
    PeakPlanPageStory,
    RecordHeading,
    Slot,
    TaskHighlight,
    TaskInspector,
    TaskLabel,
    TaskTile,
    TaskTitlePipe,
    TextPipe,
  ],
  templateUrl: './peak-plan-page.html',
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
export class PeakPlanPage {
  private readonly store = inject(PeakReadinessStore);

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
        title: task ? taskTitle(task) : 'Peak plan',
        description: task?.note,
        isPrivate: true,
      };
    });
  }
}
