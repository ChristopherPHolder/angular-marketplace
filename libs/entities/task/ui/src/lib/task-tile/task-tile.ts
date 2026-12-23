import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  TASK_KIND_OPTIONS,
  Task,
  taskOption,
} from '@marketplace/entities/task/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { TaskTitlePipe } from '../task-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-task-tile',
  imports: [Badge, CardLink, Icon, MarketLink, TaskTitlePipe, TextPipe],
  templateUrl: './task-tile.html',
  styleUrl: './task-tile.scss',
})
export class TaskTile {
  readonly task = input.required<Task>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly kindOption = computed(() =>
    taskOption(TASK_KIND_OPTIONS, this.task().kind),
  );
}
