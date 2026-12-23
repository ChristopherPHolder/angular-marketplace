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
import { SpareSuppliesStore } from '@marketplace/facilities/spare-supplies/data-access';
import { SupplyItemPageFacts } from '../supply-item-page-facts/supply-item-page-facts';
import { SupplyItemPageStory } from '../supply-item-page-story/supply-item-page-story';

/** What was asked for, how many, and why. */
@Component({
  selector: 'facilities-supply-item-page',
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
    RecordHeading,
    RequisitionHighlight,
    RequisitionInspector,
    RequisitionLabel,
    RequisitionTile,
    RequisitionTitlePipe,
    Slot,
    SupplyItemPageFacts,
    SupplyItemPageStory,
    TextPipe,
  ],
  templateUrl: './supply-item-page.html',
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
export class SupplyItemPage {
  private readonly store = inject(SpareSuppliesStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('facilities.spare-supplies.manage'),
  );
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
    this.requisition.hasValue() &&
    this.permissions.can('facilities.spare-supplies.manage')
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
        title: requisition ? requisitionTitle(requisition) : 'Supply item',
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
