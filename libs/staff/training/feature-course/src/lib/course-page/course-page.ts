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
  Training,
  TrainingStatus,
  trainingTitle,
} from '@marketplace/entities/training/model';
import {
  TrainingCard,
  TrainingHighlight,
  TrainingInspector,
  TrainingLabel,
  TrainingTitlePipe,
} from '@marketplace/entities/training/ui';
import { TrainingStore } from '@marketplace/staff/training/data-access';
import { CoursePageFacts } from '../course-page-facts/course-page-facts';
import { CoursePageStory } from '../course-page-story/course-page-story';

/** What it teaches, how long it takes and how long it counts. */
@Component({
  selector: 'staff-course-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    CoursePageFacts,
    CoursePageStory,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
    TrainingCard,
    TrainingHighlight,
    TrainingInspector,
    TrainingLabel,
    TrainingTitlePipe,
  ],
  templateUrl: './course-page.html',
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
export class CoursePage {
  private readonly store = inject(TrainingStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('staff.training.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly training = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const training = this.training.hasValue()
      ? this.training.value()
      : undefined;
    return [
      { label: 'Due', at: training?.dueAt },
      { label: 'Passed', at: training?.passedAt },
    ];
  });
  protected readonly steps = computed(() =>
    this.training.hasValue() && this.permissions.can('staff.training.manage')
      ? this.store.steps(this.training.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const training = this.training.hasValue()
        ? this.training.value()
        : undefined;
      return {
        title: training ? trainingTitle(training) : 'Course',
        description:
          'What it teaches, how long it takes and how long it counts.',
        isPrivate: true,
      };
    });
  }

  protected async move(status: TrainingStatus): Promise<void> {
    const training = this.training.value();
    if (!training) return;
    await this.moving.run(async () =>
      this.training.set(await this.store.move(training, status)),
    );
  }
  protected async save(changes: Partial<Training>): Promise<void> {
    const training = this.training.value();
    if (!training) return;
    await this.saving.run(async () =>
      this.training.set(await this.store.change(training.id, changes)),
    );
  }
}
