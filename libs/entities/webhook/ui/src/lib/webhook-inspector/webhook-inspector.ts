import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Webhook } from '@marketplace/entities/webhook/model';

import { WebhookDetailPanel } from '../webhook-detail-panel/webhook-detail-panel';
import { WebhookPrintSheet } from '../webhook-print-sheet/webhook-print-sheet';
import { WebhookQuickEdit } from '../webhook-quick-edit/webhook-quick-edit';
import { WebhookActivity } from '../webhook-activity/webhook-activity';
import { WebhookFlow } from '../webhook-flow/webhook-flow';

/** More ways to look at one webhook. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-webhook-inspector',
  imports: [
    TextPipe,
    WebhookActivity,
    WebhookDetailPanel,
    WebhookFlow,
    WebhookPrintSheet,
    WebhookQuickEdit,
  ],
  templateUrl: './webhook-inspector.html',
  styleUrl: './webhook-inspector.scss',
})
export class WebhookInspector {
  readonly webhook = input.required<Webhook>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Webhook>>();

  protected readonly way = signal('');
}
