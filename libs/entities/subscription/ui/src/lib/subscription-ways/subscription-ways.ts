import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Subscription } from '@marketplace/entities/subscription/model';

import { SubscriptionBoard } from '../subscription-board/subscription-board';
import { SubscriptionMonth } from '../subscription-month/subscription-month';
import { SubscriptionTimeline } from '../subscription-timeline/subscription-timeline';
import { SubscriptionComparison } from '../subscription-comparison/subscription-comparison';
import { SubscriptionBreakdown } from '../subscription-breakdown/subscription-breakdown';
import { SubscriptionFigures } from '../subscription-figures/subscription-figures';
import { SubscriptionListSheet } from '../subscription-list-sheet/subscription-list-sheet';
import { SubscriptionBulk } from '../subscription-bulk/subscription-bulk';

/** The subscriptions of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-subscription-ways',
  imports: [
    SubscriptionBoard,
    SubscriptionBreakdown,
    SubscriptionBulk,
    SubscriptionComparison,
    SubscriptionFigures,
    SubscriptionListSheet,
    SubscriptionMonth,
    SubscriptionTimeline,
    TextPipe,
  ],
  templateUrl: './subscription-ways.html',
  styleUrl: './subscription-ways.scss',
})
export class SubscriptionWays {
  readonly subscriptions = input.required<readonly Subscription[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Subscription['status'];
  }>();

  protected readonly way = signal('list');
}
