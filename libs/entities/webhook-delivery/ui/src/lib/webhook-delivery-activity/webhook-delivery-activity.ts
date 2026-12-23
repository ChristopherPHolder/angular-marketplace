import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { WebhookDelivery } from '@marketplace/entities/webhook-delivery/model';

import { WebhookDeliveryTitlePipe } from '../webhook-delivery-title-pipe';

/** What happened to one message and what is still ahead, from its dates. */
@Component({
  selector: 'entity-webhook-delivery-activity',
  imports: [DatePipe, NumberPipe, TextPipe, WebhookDeliveryTitlePipe],
  templateUrl: './webhook-delivery-activity.html',
  styleUrl: './webhook-delivery-activity.scss',
})
export class WebhookDeliveryActivity {
  readonly webhookDelivery = input.required<WebhookDelivery>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Next attempt', at: this.webhookDelivery().nextAttemptAt },
      { label: 'Made', at: this.webhookDelivery().createdAt },
    ]
      .flatMap(({ label, at }) =>
        at ? [{ label, at, isAhead: at > now }] : [],
      )
      .filter(({ isAhead }) => !this.pastOnly() || !isAhead)
      .sort((a, b) => a.at.localeCompare(b.at));
    return all.map((moment, index) => ({
      ...moment,
      days: index
        ? Math.round(
            (Date.parse(moment.at) - Date.parse(all[index - 1].at)) /
              86_400_000,
          )
        : undefined,
    }));
  });
}
