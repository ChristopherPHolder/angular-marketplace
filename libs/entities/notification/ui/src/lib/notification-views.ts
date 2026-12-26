import { KindViews } from '@marketplace/core/kinds/util';
import {
  Notification,
  NOTIFICATION_KIND,
} from '@marketplace/entities/notification/model';
import { NotificationHighlight } from './notification-highlight/notification-highlight';

/** What only notifications have, for the views and pages that all kinds share. */
export const NOTIFICATION_VIEWS: KindViews<Notification> = {
  kind: NOTIFICATION_KIND,
  highlight: NotificationHighlight,
};
