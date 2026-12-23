import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { Alert } from '@marketplace/design-system/alert';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListFilters,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  WebhookDeliveryLoader,
  WebhookDeliveryRepository,
} from '@marketplace/entities/webhook-delivery/data-access';
import {
  WEBHOOK_DELIVERY_STATUSES,
  WebhookDeliveryDraft,
} from '@marketplace/entities/webhook-delivery/model';
import {
  WebhookDeliveryWays,
  WebhookDeliveryRow,
} from '@marketplace/entities/webhook-delivery/ui';

/** Every record of this kind: messages. */
@Component({
  selector: 'records-webhook-deliveries-page',
  imports: [
    Alert,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
    WebhookDeliveryRow,
    WebhookDeliveryWays,
  ],
  templateUrl: './webhook-deliveries-page.html',
  styleUrl: './webhook-deliveries-page.scss',
})
export class WebhookDeliveriesPage {
  private readonly repository = inject(WebhookDeliveryRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.technology.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: '-createdAt',
    filters: ['status'],
  });
  protected readonly list = inject(WebhookDeliveryLoader).list(
    this.address.request,
  );
  protected readonly orders = [{ value: '-createdAt', label: 'Usual order' }];
  protected readonly fields = [
    {
      name: 'status',
      label: 'Status',
      options: WEBHOOK_DELIVERY_STATUSES,
      isMain: true,
    },
  ];

  constructor() {
    describePage(() => ({
      title: 'Messages',
      description: 'Every record of this kind: messages.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, {
            status,
          } as Partial<WebhookDeliveryDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
