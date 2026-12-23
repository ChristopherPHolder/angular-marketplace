import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Webhook } from '@marketplace/entities/webhook/model';

import { WebhookLabel } from '../webhook-label/webhook-label';
import { WebhookTitlePipe } from '../webhook-title-pipe';

/** One webhook on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-webhook-print-sheet',
  imports: [DatePipe, NumberPipe, TextPipe, WebhookLabel, WebhookTitlePipe],
  templateUrl: './webhook-print-sheet.html',
  styleUrl: './webhook-print-sheet.scss',
})
export class WebhookPrintSheet {
  readonly webhook = input.required<Webhook>();

  protected print(): void {
    globalThis.print?.();
  }
}
