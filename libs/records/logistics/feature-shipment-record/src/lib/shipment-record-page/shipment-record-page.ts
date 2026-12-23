import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { Alert } from '@marketplace/design-system/alert';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  ShipmentLoader,
  ShipmentRepository,
} from '@marketplace/entities/shipment/data-access';
import { Shipment, ShipmentDraft } from '@marketplace/entities/shipment/model';
import {
  ShipmentCard,
  ShipmentHighlight,
  ShipmentInspector,
  ShipmentLabel,
  ShipmentTile,
  ShipmentTitlePipe,
} from '@marketplace/entities/shipment/ui';

/** One record: delivery, the way it looks across the market. */
@Component({
  selector: 'records-shipment-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    ShipmentCard,
    ShipmentHighlight,
    ShipmentInspector,
    ShipmentLabel,
    ShipmentTile,
    ShipmentTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './shipment-record-page.html',
  styleUrl: './shipment-record-page.scss',
})
export class ShipmentRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(ShipmentRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.logistics.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(ShipmentLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Delivery',
      description: 'One record: delivery.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Shipment>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<ShipmentDraft>),
    );
    this.record.reload();
  }
}
