/** Topics people think of as one thing, and decide about together. */
export interface TopicGroup {
  readonly name: string;
  /** In English, for the `text` pipe. */
  readonly label: string;
  readonly help: string;
  /** What the names of its topics start with, such as `order` or `listing.price`. */
  readonly topics: readonly string[];
  /** Nobody can switch it off: it protects them. */
  readonly isAlwaysOn?: boolean;
}

export const TOPIC_GROUPS = [
  {
    name: 'orders',
    label: 'Orders and bookings',
    help: 'Paid, on its way, arrived, or something is wrong',
    topics: [
      'order',
      'payment',
      'refund',
      'return',
      'claim',
      'booking',
      'visit',
    ],
  },
  {
    name: 'offers',
    label: 'Offers and bids',
    help: 'Somebody answers your offer, or bids more than you',
    topics: ['offer', 'auction', 'bid'],
  },
  {
    name: 'messages',
    label: 'Messages and questions',
    help: 'Somebody writes to you or answers you',
    topics: ['message', 'question', 'case'],
  },
  {
    name: 'finds',
    label: 'What you are looking for',
    help: 'New finds for your searches, and lower prices',
    topics: ['search', 'price', 'listing.price', 'wanted'],
  },
  {
    name: 'shop',
    label: 'Your shop',
    help: 'New reviews, listings and how things are going',
    topics: ['review', 'listing', 'insight', 'payout'],
  },
  {
    name: 'news',
    label: 'News and offers from us',
    help: 'What is new here, and when something is cheaper',
    topics: [],
  },
  {
    name: 'safety',
    label: 'Safety of your account',
    help: 'Somebody signs in on a new device, or your password changes',
    topics: ['account', 'session'],
    isAlwaysOn: true,
  },
] as const satisfies readonly TopicGroup[];

export type TopicGroupName = (typeof TOPIC_GROUPS)[number]['name'];

/** `listing.price-dropped` is about what somebody looks for, `listing.published` about a shop. Anything we don't know is news. */
export function topicGroupOf(
  topic: string,
): TopicGroup & { readonly name: TopicGroupName } {
  const matches = TOPIC_GROUPS.flatMap((group) =>
    (group.topics as readonly string[])
      .filter((start) => topic.startsWith(start))
      .map((start) => ({ group, length: start.length })),
  ).sort((one, other) => other.length - one.length);
  return (
    matches[0]?.group ??
    TOPIC_GROUPS[TOPIC_GROUPS.findIndex(({ name }) => name === 'news')]
  );
}
