import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Webhook } from '@marketplace/entities/webhook/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { WebhookTitlePipe } from '../webhook-title-pipe';

/** Webhooks in the order of last message, month by month. */
@Component({
  selector: 'entity-webhook-timeline',
  imports: [DatePipe, MarketLink, NumberPipe, TextPipe, WebhookTitlePipe],
  templateUrl: './webhook-timeline.html',
  styleUrl: './webhook-timeline.scss',
})
export class WebhookTimeline {
  readonly webhooks = input.required<readonly Webhook[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.webhooks()
      .filter((one) => one.lastDeliveryAt)
      .sort((a, b) =>
        (a.lastDeliveryAt ?? '').localeCompare(b.lastDeliveryAt ?? ''),
      );
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Webhook[]>();
    for (const one of dated) {
      const month = (one.lastDeliveryAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
}
