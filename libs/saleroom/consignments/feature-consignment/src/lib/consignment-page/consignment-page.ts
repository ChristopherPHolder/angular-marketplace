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
import { NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  Consignment,
  ConsignmentStatus,
  consignmentTitle,
} from '@marketplace/entities/consignment/model';
import {
  ConsignmentCard,
  ConsignmentHighlight,
  ConsignmentInspector,
  ConsignmentLabel,
  ConsignmentTitlePipe,
} from '@marketplace/entities/consignment/ui';
import { ConsignmentsStore } from '@marketplace/saleroom/consignments/data-access';
import { ConsignmentPageFacts } from '../consignment-page-facts/consignment-page-facts';
import { ConsignmentPageStory } from '../consignment-page-story/consignment-page-story';

/** What it is, who brought it and what it may bring. */
@Component({
  selector: 'saleroom-consignment-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    ConsignmentCard,
    ConsignmentHighlight,
    ConsignmentInspector,
    ConsignmentLabel,
    ConsignmentPageFacts,
    ConsignmentPageStory,
    ConsignmentTitlePipe,
    Each,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './consignment-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class ConsignmentPage {
  private readonly store = inject(ConsignmentsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('saleroom.consignments.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly consignment = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.consignment.hasValue() &&
    this.permissions.can('saleroom.consignments.manage')
      ? this.store.steps(this.consignment.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const consignment = this.consignment.hasValue()
        ? this.consignment.value()
        : undefined;
      return {
        title: consignment ? consignmentTitle(consignment) : 'Consignment',
        description: consignment?.description,
        isPrivate: true,
      };
    });
  }

  protected async move(status: ConsignmentStatus): Promise<void> {
    const consignment = this.consignment.value();
    if (!consignment) return;
    await this.moving.run(async () =>
      this.consignment.set(await this.store.move(consignment, status)),
    );
  }
  protected async save(changes: Partial<Consignment>): Promise<void> {
    const consignment = this.consignment.value();
    if (!consignment) return;
    await this.saving.run(async () =>
      this.consignment.set(await this.store.change(consignment.id, changes)),
    );
  }
}
