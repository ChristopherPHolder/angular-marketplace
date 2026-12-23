/** One kind of thing we know about somebody, and by which fields it is theirs. */
export interface OwnRecords {
  readonly kind: string;
  /** In English, for the `text` pipe. */
  readonly label: string;
  readonly help?: string;
  /** Each holds the id of a person. One of them is enough. */
  readonly theirs: readonly string[];
}

/** Everything the market keeps about a person, in the order people think of it. */
export const OWN_RECORDS: readonly OwnRecords[] = [
  {
    kind: 'user',
    label: 'Your profile',
    help: 'Your name, how to reach you, and what you wrote about yourself',
    theirs: ['id'],
  },
  { kind: 'address', label: 'Addresses', theirs: ['userId'] },
  { kind: 'order', label: 'Orders', theirs: ['buyerId'] },
  { kind: 'payment', label: 'Payments', theirs: ['payerId'] },
  { kind: 'booking', label: 'Bookings', theirs: ['guestId'] },
  { kind: 'offer', label: 'Offers', theirs: ['buyerId'] },
  { kind: 'bid', label: 'Bids', theirs: ['bidderId'] },
  {
    kind: 'conversation',
    label: 'Conversations',
    help: 'With what the others wrote to you',
    theirs: ['startedById', 'withId'],
  },
  { kind: 'review', label: 'Reviews', theirs: ['authorId'] },
  { kind: 'question', label: 'Questions', theirs: ['askedById'] },
  { kind: 'claim', label: 'Problems with orders', theirs: ['openedById'] },
  { kind: 'case', label: 'Requests to our support', theirs: ['openedById'] },
  {
    kind: 'abuse-report',
    label: 'What you reported',
    theirs: ['reportedById'],
  },
  { kind: 'notification', label: 'Notifications', theirs: ['recipientId'] },
  { kind: 'seller', label: 'Your shop', theirs: ['userId'] },
];

export function isTheirs(
  { theirs }: OwnRecords,
  item: Readonly<Record<string, unknown>>,
  personId: string,
): boolean {
  return theirs.some((field) => item[field] === personId);
}

/** How many there are of a kind. */
export interface RecordCount {
  readonly kind: string;
  readonly count: number;
}
