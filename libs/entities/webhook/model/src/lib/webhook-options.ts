/** One of a few answers. The label is in English, for the `text` pipe. */
export interface WebhookOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type WebhookStatus = 'active' | 'failing' | 'paused';

/** In the order things usually go. */
export const WEBHOOK_STATUSES: readonly WebhookOption<WebhookStatus>[] = [
  { value: 'active', label: 'Active', tone: 'success' },
  { value: 'failing', label: 'Doesn’t answer', tone: 'danger' },
  { value: 'paused', label: 'Paused', tone: 'neutral' },
];

/** How to show an answer: `webhookOption(WEBHOOK_STATUSES, webhook.status)`. */
export function webhookOption<Value extends string>(
  options: readonly WebhookOption<Value>[],
  value: Value,
): WebhookOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
