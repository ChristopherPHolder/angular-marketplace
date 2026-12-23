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
  DeliveryAreaLoader,
  DeliveryAreaRepository,
} from '@marketplace/entities/delivery-area/data-access';
import {
  DeliveryArea,
  DeliveryAreaDraft,
} from '@marketplace/entities/delivery-area/model';
import {
  DeliveryAreaCard,
  DeliveryAreaHighlight,
  DeliveryAreaInspector,
  DeliveryAreaLabel,
  DeliveryAreaTile,
  DeliveryAreaTitlePipe,
} from '@marketplace/entities/delivery-area/ui';

/** One record: delivery area, the way it looks across the market. */
@Component({
  selector: 'records-delivery-area-record-page',
  imports: [
    Alert,
    DeliveryAreaCard,
    DeliveryAreaHighlight,
    DeliveryAreaInspector,
    DeliveryAreaLabel,
    DeliveryAreaTile,
    DeliveryAreaTitlePipe,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './delivery-area-record-page.html',
  styleUrl: './delivery-area-record-page.scss',
})
export class DeliveryAreaRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(DeliveryAreaRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.logistics.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(DeliveryAreaLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Delivery area',
      description: 'One record: delivery area.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<DeliveryArea>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<DeliveryAreaDraft>),
    );
    this.record.reload();
  }
}
