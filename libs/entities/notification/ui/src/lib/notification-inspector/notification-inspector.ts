import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Notification } from '@marketplace/entities/notification/model';

import { NotificationDetailPanel } from '../notification-detail-panel/notification-detail-panel';
import { NotificationPrintSheet } from '../notification-print-sheet/notification-print-sheet';
import { NotificationQuickEdit } from '../notification-quick-edit/notification-quick-edit';
import { NotificationActivity } from '../notification-activity/notification-activity';
import { NotificationFlow } from '../notification-flow/notification-flow';

/** More ways to look at one notification. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-notification-inspector',
  imports: [
    NotificationActivity,
    NotificationDetailPanel,
    NotificationFlow,
    NotificationPrintSheet,
    NotificationQuickEdit,
    TextPipe,
  ],
  templateUrl: './notification-inspector.html',
  styleUrl: './notification-inspector.scss',
})
export class NotificationInspector {
  readonly notification = input.required<Notification>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Notification>>();

  protected readonly way = signal('');
}
