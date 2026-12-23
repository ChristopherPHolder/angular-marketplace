import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { WebhookDeliveryLoader } from '@marketplace/entities/webhook-delivery/data-access';
import {
  WebhookDeliveryCard,
  WebhookDeliveryHighlight,
  WebhookDeliveryInspector,
  WebhookDeliveryLabel,
  WebhookDeliveryTitlePipe,
} from '@marketplace/entities/webhook-delivery/ui';

/** One record: message, the way it looks across the market. */
@Component({
  selector: 'records-webhook-delivery-record-page',
  imports: [
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
    WebhookDeliveryCard,
    WebhookDeliveryHighlight,
    WebhookDeliveryInspector,
    WebhookDeliveryLabel,
    WebhookDeliveryTitlePipe,
  ],
  templateUrl: './webhook-delivery-record-page.html',
  styleUrl: './webhook-delivery-record-page.scss',
})
export class WebhookDeliveryRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  protected readonly record = inject(WebhookDeliveryLoader).one(() =>
    this.id(),
  );

  constructor() {
    describePage(() => ({
      title: 'Message',
      description: 'One record: message.',
      isPrivate: true,
    }));
  }
}
