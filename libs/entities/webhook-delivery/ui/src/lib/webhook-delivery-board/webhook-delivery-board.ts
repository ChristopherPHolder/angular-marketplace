import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  WEBHOOK_DELIVERY_STATUSES,
  WebhookDelivery,
} from '@marketplace/entities/webhook-delivery/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { WebhookDeliveryTitlePipe } from '../webhook-delivery-title-pipe';

/** Messages in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-webhook-delivery-board',
  imports: [
    DatePipe,
    MarketLink,
    NumberPipe,
    TextPipe,
    WebhookDeliveryTitlePipe,
  ],
  templateUrl: './webhook-delivery-board.html',
  styleUrl: './webhook-delivery-board.scss',
})
export class WebhookDeliveryBoard {
  readonly webhookDeliveries = input.required<readonly WebhookDelivery[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    WEBHOOK_DELIVERY_STATUSES.map((status) => {
      const all = this.webhookDeliveries().filter(
        (one) => one.status === status.value,
      );
      return { status, all };
    }),
  );
}
