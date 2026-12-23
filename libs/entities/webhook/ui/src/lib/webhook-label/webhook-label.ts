import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  WEBHOOK_STATUSES,
  Webhook,
  webhookOption,
} from '@marketplace/entities/webhook/model';

/** Where it stands, in a word and a color: active, doesn’t answer, paused. */
@Component({
  selector: 'entity-webhook-label',
  imports: [Badge, TextPipe],
  templateUrl: './webhook-label.html',
  styleUrl: './webhook-label.scss',
})
export class WebhookLabel {
  readonly webhook = input.required<Webhook>();

  protected readonly status = computed(() =>
    webhookOption(WEBHOOK_STATUSES, this.webhook().status),
  );
}
