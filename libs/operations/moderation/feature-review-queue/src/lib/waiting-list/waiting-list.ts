import { Component, input, output } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import { Waiting } from '../waiting';

/** What waits, and what is already known about each. */
@Component({
  selector: 'operations-waiting-list',
  imports: [Badge, DatePipe, Icon, MediaImage, MoneyPipe, TextPipe],
  templateUrl: './waiting-list.html',
  styleUrl: './waiting-list.scss',
})
export class WaitingList {
  readonly waiting = input.required<readonly Waiting[]>();
  /** The id of the one that is open. */
  readonly current = input<string>();
  readonly picked = output<string>();

  protected readonly small = { phone: '64px', desktop: '64px' };
}
