import { TOPIC_GROUPS, TopicGroupName, topicGroupOf } from './topic-groups';

/** Everything is in the inbox. These are on top of that. */
export const DELIVERY_CHANNELS = [
  { value: 'screen', label: 'On the page' },
  { value: 'email', label: 'Email' },
  { value: 'push', label: 'Push message' },
  { value: 'text-message', label: 'Text message' },
] as const;

export type DeliveryChannel = (typeof DELIVERY_CHANNELS)[number]['value'];

export type EmailRhythm = 'at-once' | 'daily' | 'weekly';

/** Times of a day, such as `22:00` to `07:00`. */
export interface QuietHours {
  readonly from: string;
  readonly until: string;
}

/** How somebody wants to be reached. */
export interface DeliveryPreferences {
  readonly channels: Readonly<
    Record<TopicGroupName, readonly DeliveryChannel[]>
  >;
  readonly emails: EmailRhythm;
  readonly quiet?: QuietHours;
  /** Nothing but the inbox until then. */
  readonly pausedUntil?: string;
}

/** What people get who never chose: what they wait for right away, and no advertising. */
export const USUAL_DELIVERY: DeliveryPreferences = {
  channels: {
    orders: ['screen', 'email', 'push'],
    offers: ['screen', 'email', 'push'],
    messages: ['screen', 'email', 'push'],
    finds: ['screen', 'email'],
    shop: ['screen', 'email'],
    news: ['screen'],
    safety: ['screen', 'email', 'push'],
  },
  emails: 'at-once',
};

/** One way a notification reaches somebody. */
export interface Delivery {
  readonly channel: DeliveryChannel;
  readonly at: Date;
  /** Why it doesn't come right away. */
  readonly waitsFor?: 'quiet' | 'pause' | 'digest';
}

/** Summaries come when people have breakfast, and the weekly one on Monday. */
const DIGEST_HOUR = 8;
const MONDAY = 1;

/** When and where something reaches somebody. Nothing means that it only is in the inbox. */
export function deliveriesOf(
  topic: string,
  preferences: DeliveryPreferences,
  now: Date,
): readonly Delivery[] {
  const { name, isAlwaysOn } = topicGroupOf(topic);
  if (isAlwaysOn) {
    return USUAL_DELIVERY.channels[name].map((channel) => ({
      channel,
      at: now,
    }));
  }
  return preferences.channels[name].flatMap(
    (channel) => deliveryBy(channel, preferences, now) ?? [],
  );
}

function deliveryBy(
  channel: DeliveryChannel,
  { pausedUntil, quiet, emails }: DeliveryPreferences,
  now: Date,
): Delivery | undefined {
  const isPaused = pausedUntil !== undefined && new Date(pausedUntil) > now;
  const awake = isPaused ? new Date(pausedUntil) : now;
  const paused = isPaused ? ({ waitsFor: 'pause' } as const) : {};
  if (channel === 'email') {
    // An email doesn't wake anybody, so it may come in quiet hours.
    return emails === 'at-once'
      ? { channel, at: awake, ...paused }
      : { channel, at: nextDigest(emails, awake), waitsFor: 'digest' };
  }
  const rested = quiet ? endOfQuiet(quiet, awake) : awake;
  // What is late on the page is old news: the inbox has it.
  if (channel === 'screen') {
    return rested.getTime() === now.getTime()
      ? { channel, at: now }
      : undefined;
  }
  return rested > awake
    ? { channel, at: rested, waitsFor: 'quiet' }
    : { channel, at: awake, ...paused };
}

/** The same moment outside of quiet hours, which may go past midnight. */
function endOfQuiet({ from, until }: QuietHours, at: Date): Date {
  const [start, end] = [minutesOf(from), minutesOf(until)];
  const minutes = at.getHours() * 60 + at.getMinutes();
  const overnight = start > end;
  const isQuiet = overnight
    ? minutes >= start || minutes < end
    : minutes >= start && minutes < end;
  if (!isQuiet) return at;
  const days = overnight && minutes >= start ? 1 : 0;
  return onDay(at, days, Math.floor(end / 60), end % 60);
}

function nextDigest(emails: EmailRhythm, after: Date): Date {
  const isToday = after.getHours() < DIGEST_HOUR;
  if (emails === 'daily') return onDay(after, isToday ? 0 : 1, DIGEST_HOUR);
  const days = (MONDAY - after.getDay() + 7) % 7;
  return onDay(after, days === 0 && !isToday ? 7 : days, DIGEST_HOUR);
}

const onDay = (from: Date, days: number, hour: number, minute = 0): Date =>
  new Date(
    from.getFullYear(),
    from.getMonth(),
    from.getDate() + days,
    hour,
    minute,
  );

const minutesOf = (time: string): number => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
};

const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

/** Makes sense of what was kept, also by an older version, and fills the gaps. */
export function readDeliveryPreferences(kept: unknown): DeliveryPreferences {
  const { channels, emails, quiet, pausedUntil } = asObject(kept);
  const chosen = asObject(channels);
  const { from, until } = asObject(quiet);
  return {
    channels: Object.fromEntries(
      TOPIC_GROUPS.map(({ name }) => [
        name,
        Array.isArray(chosen[name])
          ? DELIVERY_CHANNELS.map(({ value }) => value).filter((value) =>
              (chosen[name] as unknown[]).includes(value),
            )
          : USUAL_DELIVERY.channels[name],
      ]),
    ) as DeliveryPreferences['channels'],
    emails:
      emails === 'daily' || emails === 'weekly'
        ? emails
        : USUAL_DELIVERY.emails,
    ...(isTime(from) && isTime(until) && from !== until
      ? { quiet: { from, until } }
      : {}),
    ...(typeof pausedUntil === 'string' && !isNaN(Date.parse(pausedUntil))
      ? { pausedUntil }
      : {}),
  };
}

const isTime = (value: unknown): value is string =>
  typeof value === 'string' && TIME.test(value);

const asObject = (value: unknown): Readonly<Record<string, unknown>> =>
  typeof value === 'object' && value !== null
    ? (value as Readonly<Record<string, unknown>>)
    : {};
