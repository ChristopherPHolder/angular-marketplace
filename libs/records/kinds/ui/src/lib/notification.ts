import {
  NotificationCard,
  NotificationHighlight,
  NotificationInspector,
  NotificationLabel,
  NotificationWays,
} from '@marketplace/entities/notification/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws notifications. */
export const notificationViews: RecordViews = {
  input: 'notification',
  inputs: 'notifications',
  ways: NotificationWays,
  row: NotificationCard,
  card: NotificationCard,
  label: NotificationLabel,
  inspector: NotificationInspector,
  looks: [NotificationLabel, NotificationHighlight, NotificationCard],
};
