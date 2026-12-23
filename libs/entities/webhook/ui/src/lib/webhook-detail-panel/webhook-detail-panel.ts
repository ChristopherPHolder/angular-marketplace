import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Webhook } from '@marketplace/entities/webhook/model';

import { WebhookTitlePipe } from '../webhook-title-pipe';

/** Everything about one webhook beside a list, in groups that fold. */
@Component({
  selector: 'entity-webhook-detail-panel',
  imports: [DatePipe, NumberPipe, TextPipe, WebhookTitlePipe],
  templateUrl: './webhook-detail-panel.html',
  styleUrl: './webhook-detail-panel.scss',
})
export class WebhookDetailPanel {
  readonly webhook = input.required<Webhook>();

  protected readonly copied = signal(false);

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.webhook().id);
    this.copied.set(true);
  }
}
