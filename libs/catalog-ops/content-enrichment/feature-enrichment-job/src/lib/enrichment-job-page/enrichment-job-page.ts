import { Component, computed, inject } from '@angular/core';
import { ContentEnrichmentStore } from '@marketplace/catalog-ops/content-enrichment/data-access';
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
import { EnrichmentJobPageFacts } from '../enrichment-job-page-facts/enrichment-job-page-facts';
import { EnrichmentJobPageStory } from '../enrichment-job-page-story/enrichment-job-page-story';

/** What needs writing and its state. */
@Component({
  selector: 'catalog-ops-enrichment-job-page',
  imports: [
    ActionsMenu,
    Arrangement,
    Each,
    EnrichmentJobPageFacts,
    EnrichmentJobPageStory,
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
  templateUrl: './enrichment-job-page.html',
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
export class EnrichmentJobPage {
  private readonly store = inject(ContentEnrichmentStore);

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
        title: task ? taskTitle(task) : 'Enrichment job',
        description: task?.note,
        isPrivate: true,
      };
    });
  }
}
