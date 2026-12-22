import { NewNotification } from './notifications';

/** The topic our backend sends notifications under, over the live connection. */
export const NOTIFICATION_TOPIC = 'notification';

/** A notification on its way from the backend to a person. */
export interface NotificationMessage extends NewNotification {
  /** The same message can arrive twice, for example after reconnecting. */
  readonly id: string;
}
