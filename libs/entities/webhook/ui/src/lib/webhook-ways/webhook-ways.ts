import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Webhook } from '@marketplace/entities/webhook/model';

import { WebhookBoard } from '../webhook-board/webhook-board';
import { WebhookMonth } from '../webhook-month/webhook-month';
import { WebhookTimeline } from '../webhook-timeline/webhook-timeline';
import { WebhookComparison } from '../webhook-comparison/webhook-comparison';
import { WebhookBreakdown } from '../webhook-breakdown/webhook-breakdown';
import { WebhookFigures } from '../webhook-figures/webhook-figures';
import { WebhookListSheet } from '../webhook-list-sheet/webhook-list-sheet';
import { WebhookBulk } from '../webhook-bulk/webhook-bulk';

/** The webhooks of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-webhook-ways',
  imports: [
    TextPipe,
    WebhookBoard,
    WebhookBreakdown,
    WebhookBulk,
    WebhookComparison,
    WebhookFigures,
    WebhookListSheet,
    WebhookMonth,
    WebhookTimeline,
  ],
  templateUrl: './webhook-ways.html',
  styleUrl: './webhook-ways.scss',
})
export class WebhookWays {
  readonly webhooks = input.required<readonly Webhook[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Webhook['status'];
  }>();

  protected readonly way = signal('list');
}
