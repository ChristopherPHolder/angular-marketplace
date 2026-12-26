import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Webhook } from '@marketplace/entities/webhook/model';

/** What people look for in a webhook. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-webhook-highlight',
  imports: [Badge, NumberPipe, TextPipe],
  templateUrl: './webhook-highlight.html',
})
export class WebhookHighlight {
  readonly webhook = input.required<Webhook>();
}
