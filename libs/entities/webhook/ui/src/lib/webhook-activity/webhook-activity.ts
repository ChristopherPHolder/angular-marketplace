import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Webhook } from '@marketplace/entities/webhook/model';

import { WebhookTitlePipe } from '../webhook-title-pipe';

/** What happened to one webhook and what is still ahead, from its dates. */
@Component({
  selector: 'entity-webhook-activity',
  imports: [DatePipe, NumberPipe, TextPipe, WebhookTitlePipe],
  templateUrl: './webhook-activity.html',
  styleUrl: './webhook-activity.scss',
})
export class WebhookActivity {
  readonly webhook = input.required<Webhook>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Last message', at: this.webhook().lastDeliveryAt },
      { label: 'Made', at: this.webhook().createdAt },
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
