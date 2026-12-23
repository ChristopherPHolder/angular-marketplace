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
import { Moment, Moments, NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  Requisition,
  RequisitionStatus,
  requisitionTitle,
} from '@marketplace/entities/requisition/model';
import {
  RequisitionHighlight,
  RequisitionInspector,
  RequisitionLabel,
  RequisitionTile,
  RequisitionTitlePipe,
} from '@marketplace/entities/requisition/ui';
import { HomeStore } from '@marketplace/procurement/home/data-access';
import { BuyingTaskPageFacts } from '../buying-task-page-facts/buying-task-page-facts';
import { BuyingTaskPageStory } from '../buying-task-page-story/buying-task-page-story';

/** What you are asked to do, and by when. */
@Component({
  selector: 'procurement-buying-task-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    BuyingTaskPageFacts,
    BuyingTaskPageStory,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    NextSteps,
    PageLayout,
    RecordHeading,
    RequisitionHighlight,
    RequisitionInspector,
    RequisitionLabel,
    RequisitionTile,
    RequisitionTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './buying-task-page.html',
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
export class BuyingTaskPage {
  private readonly store = inject(HomeStore);

  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly requisition = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const requisition = this.requisition.hasValue()
      ? this.requisition.value()
      : undefined;
    return [
      { label: 'Needed by', at: requisition?.neededBy },
      { label: 'Asked on', at: requisition?.createdAt },
    ];
  });
  protected readonly steps = computed(() =>
    this.requisition.hasValue()
      ? this.store.steps(this.requisition.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const requisition = this.requisition.hasValue()
        ? this.requisition.value()
        : undefined;
      return {
        title: requisition ? requisitionTitle(requisition) : 'Buying task',
        description: requisition?.reason,
        isPrivate: true,
      };
    });
  }

  protected async move(status: RequisitionStatus): Promise<void> {
    const requisition = this.requisition.value();
    if (!requisition) return;
    await this.moving.run(async () =>
      this.requisition.set(await this.store.move(requisition, status)),
    );
  }
  protected async save(changes: Partial<Requisition>): Promise<void> {
    const requisition = this.requisition.value();
    if (!requisition) return;
    await this.saving.run(async () =>
      this.requisition.set(await this.store.change(requisition.id, changes)),
    );
  }
}
