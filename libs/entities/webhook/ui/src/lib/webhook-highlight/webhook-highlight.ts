import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Webhook } from '@marketplace/entities/webhook/model';

/** What people look for in a webhook. Every larger view has it in it. */
@Component({
  selector: 'entity-webhook-highlight',
  imports: [Badge, NumberPipe, TextPipe],
  templateUrl: './webhook-highlight.html',
  styleUrl: './webhook-highlight.scss',
})
export class WebhookHighlight {
  readonly webhook = input.required<Webhook>();
}
