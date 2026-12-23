import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Notification } from '@marketplace/entities/notification/model';

import { NotificationBoard } from '../notification-board/notification-board';
import { NotificationMonth } from '../notification-month/notification-month';
import { NotificationTimeline } from '../notification-timeline/notification-timeline';
import { NotificationComparison } from '../notification-comparison/notification-comparison';
import { NotificationBreakdown } from '../notification-breakdown/notification-breakdown';
import { NotificationListSheet } from '../notification-list-sheet/notification-list-sheet';
import { NotificationBulk } from '../notification-bulk/notification-bulk';

/** The notifications of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-notification-ways',
  imports: [
    NotificationBoard,
    NotificationBreakdown,
    NotificationBulk,
    NotificationComparison,
    NotificationListSheet,
    NotificationMonth,
    NotificationTimeline,
    TextPipe,
  ],
  templateUrl: './notification-ways.html',
  styleUrl: './notification-ways.scss',
})
export class NotificationWays {
  readonly notifications = input.required<readonly Notification[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Notification['status'];
  }>();

  protected readonly way = signal('list');
}
