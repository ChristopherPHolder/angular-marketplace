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
  Shipment,
  ShipmentStatus,
  shipmentTitle,
} from '@marketplace/entities/shipment/model';
import {
  ShipmentInspector,
  ShipmentLabel,
  ShipmentTile,
  ShipmentTitlePipe,
} from '@marketplace/entities/shipment/ui';
import { ReceivingStore } from '@marketplace/returns-center/receiving/data-access';
import { InboundReturnPageFacts } from '../inbound-return-page-facts/inbound-return-page-facts';
import { InboundReturnPageStory } from '../inbound-return-page-story/inbound-return-page-story';

/** What should be inside, and what was found. */
@Component({
  selector: 'returns-center-inbound-return-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    InboundReturnPageFacts,
    InboundReturnPageStory,
    LoadFailure,
    LoadingState,
    Moments,
    NextSteps,
    PageLayout,
    RecordHeading,
    ShipmentInspector,
    ShipmentLabel,
    ShipmentTile,
    ShipmentTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './inbound-return-page.html',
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
export class InboundReturnPage {
  private readonly store = inject(ReceivingStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('returns-center.receiving.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly shipment = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const shipment = this.shipment.hasValue()
      ? this.shipment.value()
      : undefined;
    return [
      { label: 'Sent', at: shipment?.sentAt },
      { label: 'Arrives', at: shipment?.expectedAt },
    ];
  });
  protected readonly steps = computed(() =>
    this.shipment.hasValue() &&
    this.permissions.can('returns-center.receiving.manage')
      ? this.store.steps(this.shipment.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const shipment = this.shipment.hasValue()
        ? this.shipment.value()
        : undefined;
      return {
        title: shipment ? shipmentTitle(shipment) : 'Inbound return',
        description: 'What should be inside, and what was found.',
        isPrivate: true,
      };
    });
  }

  protected async move(status: ShipmentStatus): Promise<void> {
    const shipment = this.shipment.value();
    if (!shipment) return;
    await this.moving.run(async () =>
      this.shipment.set(await this.store.move(shipment, status)),
    );
  }
  protected async save(changes: Partial<Shipment>): Promise<void> {
    const shipment = this.shipment.value();
    if (!shipment) return;
    await this.saving.run(async () =>
      this.shipment.set(await this.store.change(shipment.id, changes)),
    );
  }
}
