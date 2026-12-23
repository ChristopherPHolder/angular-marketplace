import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { WEBHOOK_STATUSES, Webhook } from '@marketplace/entities/webhook/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { WebhookTitlePipe } from '../webhook-title-pipe';

/** Webhooks in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-webhook-board',
  imports: [DatePipe, MarketLink, NumberPipe, TextPipe, WebhookTitlePipe],
  templateUrl: './webhook-board.html',
  styleUrl: './webhook-board.scss',
})
export class WebhookBoard {
  readonly webhooks = input.required<readonly Webhook[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    WEBHOOK_STATUSES.map((status) => {
      const all = this.webhooks().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.failuresInARow ?? 0), 0),
      };
    }),
  );
}
