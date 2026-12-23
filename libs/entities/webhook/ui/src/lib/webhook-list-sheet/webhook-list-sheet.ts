import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Webhook } from '@marketplace/entities/webhook/model';

import { WebhookTitlePipe } from '../webhook-title-pipe';

/** All webhooks as one table for paper, with sums below. */
@Component({
  selector: 'entity-webhook-list-sheet',
  imports: [DatePipe, NumberPipe, TextPipe, WebhookTitlePipe],
  templateUrl: './webhook-list-sheet.html',
  styleUrl: './webhook-list-sheet.scss',
})
export class WebhookListSheet {
  readonly webhooks = input.required<readonly Webhook[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.webhooks();
    return {
      failuresInARow: all.reduce(
        (total, one) => total + (one.failuresInARow ?? 0),
        0,
      ),
    };
  });

  protected print(): void {
    globalThis.print?.();
  }
}
