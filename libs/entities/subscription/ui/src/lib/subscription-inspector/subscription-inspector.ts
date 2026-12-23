import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Subscription } from '@marketplace/entities/subscription/model';

import { SubscriptionDetailPanel } from '../subscription-detail-panel/subscription-detail-panel';
import { SubscriptionPrintSheet } from '../subscription-print-sheet/subscription-print-sheet';
import { SubscriptionQuickEdit } from '../subscription-quick-edit/subscription-quick-edit';
import { SubscriptionActivity } from '../subscription-activity/subscription-activity';
import { SubscriptionFlow } from '../subscription-flow/subscription-flow';

/** More ways to look at one subscription. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-subscription-inspector',
  imports: [
    SubscriptionActivity,
    SubscriptionDetailPanel,
    SubscriptionFlow,
    SubscriptionPrintSheet,
    SubscriptionQuickEdit,
    TextPipe,
  ],
  templateUrl: './subscription-inspector.html',
  styleUrl: './subscription-inspector.scss',
})
export class SubscriptionInspector {
  readonly subscription = input.required<Subscription>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Subscription>>();

  protected readonly way = signal('');
}
