import type {
  NotificationChannel,
  NotificationStatus,
  NotificationTone,
} from './notification-options';

/** One notification, whichever source it comes from. */
export interface Notification {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: NotificationStatus;
  readonly title: string;
  readonly text: string;
  readonly topic: string;
  readonly recipientId: string;
  readonly recipientName: string;
  readonly tone: NotificationTone;
  readonly channel: NotificationChannel;
  /** Where in the market it goes on, such as `orders/history/order/demo:1`. */
  readonly link?: string;
  /** What the title was written from, for people who read another language. */
  readonly pattern?: {
    readonly text: string;
    readonly values?: Readonly<Record<string, string | number>>;
  };
  readonly sentAt: string;
  readonly readAt?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type NotificationDraft = Omit<
  Notification,
  'id' | 'recipientName' | 'sentAt' | 'status'
> & {
  /** Without it, a new one starts as `unread`. */
  readonly status?: NotificationStatus;
};
