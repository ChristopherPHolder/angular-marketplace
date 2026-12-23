import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { WebhookDelivery } from '@marketplace/entities/webhook-delivery/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { WebhookDeliveryTitlePipe } from '../webhook-delivery-title-pipe';

/** Messages in the order of next attempt, month by month. */
@Component({
  selector: 'entity-webhook-delivery-timeline',
  imports: [
    DatePipe,
    MarketLink,
    NumberPipe,
    TextPipe,
    WebhookDeliveryTitlePipe,
  ],
  templateUrl: './webhook-delivery-timeline.html',
  styleUrl: './webhook-delivery-timeline.scss',
})
export class WebhookDeliveryTimeline {
  readonly webhookDeliveries = input.required<readonly WebhookDelivery[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.webhookDeliveries()
      .filter((one) => one.nextAttemptAt)
      .sort((a, b) =>
        (a.nextAttemptAt ?? '').localeCompare(b.nextAttemptAt ?? ''),
      );
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, WebhookDelivery[]>();
    for (const one of dated) {
      const month = (one.nextAttemptAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
}
