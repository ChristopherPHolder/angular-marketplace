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
import { BuyerIntakeStore } from '@marketplace/procurement/buyer-intake/data-access';
import { IntakeRequestPageFacts } from '../intake-request-page-facts/intake-request-page-facts';
import { IntakeRequestPageStory } from '../intake-request-page-story/intake-request-page-story';

/** What was asked, who handles it and how long it has been. */
@Component({
  selector: 'procurement-intake-request-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    IntakeRequestPageFacts,
    IntakeRequestPageStory,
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
  templateUrl: './intake-request-page.html',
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
export class IntakeRequestPage {
  private readonly store = inject(BuyerIntakeStore);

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
        title: requisition ? requisitionTitle(requisition) : 'Intake request',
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
