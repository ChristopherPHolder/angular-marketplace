import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Task } from '@marketplace/entities/task/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { TaskHighlight } from '../task-highlight/task-highlight';
import { TaskLabel } from '../task-label/task-label';
import { TaskTitlePipe } from '../task-title-pipe';

/** Task for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-task-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    TaskHighlight,
    TaskLabel,
    TaskTitlePipe,
    TextPipe,
  ],
  templateUrl: './task-card.html',
  styleUrl: './task-card.scss',
})
export class TaskCard {
  readonly task = input.required<Task>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
