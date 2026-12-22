import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { Delivery } from '@marketplace/core/notifications/contract';
import type { OutgoingMessage } from '@marketplace/sources/message-provider/connection';

/** What they call it. */
const CHANNELS = {
  email: 'EMAIL',
  'text-message': 'SMS',
  push: 'PUSH',
} as const;
/** One text message. More of them would cost more. */
const SHORT = 160;

/** Writes a notification out: outside the app, nobody fills in the values any more. */
export function toOutgoingMessage(
  { to, by, message }: Delivery,
  market: MarketConfiguration,
): OutgoingMessage {
  const { text, values = {}, topic } = message;
  const body = (market.texts[text] ?? text).replace(
    /\{(\w+)\}/g,
    (place, name) => String(values[name] ?? place),
  );
  return {
    channel: CHANNELS[by],
    recipient: { external_id: to },
    ...(by === 'email' && { subject: `${market.name}: ${body}` }),
    body: by === 'text-message' ? shortened(body) : body,
    tags: [topic],
  };
}

const shortened = (text: string) =>
  text.length > SHORT ? `${text.slice(0, SHORT - 1).trimEnd()}…` : text;
