/** One of a few answers. The label is in English, for the `text` pipe. */
export interface WebhookDeliveryOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type WebhookDeliveryStatus =
  | 'waiting'
  | 'retrying'
  | 'delivered'
  | 'failed';

/** In the order things usually go. */
export const WEBHOOK_DELIVERY_STATUSES: readonly WebhookDeliveryOption<WebhookDeliveryStatus>[] =
  [
    { value: 'waiting', label: 'Waiting', tone: 'primary' },
    { value: 'retrying', label: 'Trying again', tone: 'warning' },
    { value: 'delivered', label: 'Delivered', tone: 'success' },
    { value: 'failed', label: 'Given up', tone: 'danger' },
  ];

/** How to show an answer: `webhookDeliveryOption(WEBHOOK_DELIVERY_STATUSES, webhookDelivery.status)`. */
export function webhookDeliveryOption<Value extends string>(
  options: readonly WebhookDeliveryOption<Value>[],
  value: Value,
): WebhookDeliveryOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
