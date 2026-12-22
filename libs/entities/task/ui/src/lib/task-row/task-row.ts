import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  TASK_KIND_OPTIONS,
  TASK_PRIORITY_OPTIONS,
  Task,
  taskOption,
} from '@marketplace/entities/task/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { TaskLabel } from '../task-label/task-label';
import { TaskTitlePipe } from '../task-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-task-row',
  imports: [
    Badge,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    TaskLabel,
    TaskTitlePipe,
    TextPipe,
  ],
  templateUrl: './task-row.html',
  styleUrl: './task-row.scss',
})
export class TaskRow {
  readonly task = input.required<Task>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly kindOption = computed(() =>
    taskOption(TASK_KIND_OPTIONS, this.task().kind),
  );
  protected readonly priorityOption = computed(() =>
    taskOption(TASK_PRIORITY_OPTIONS, this.task().priority),
  );
}
