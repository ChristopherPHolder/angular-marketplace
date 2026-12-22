/** Something a condition can ask about and a text can mention, such as `{total}`. */
export interface FlowValue {
  readonly name: string;
  readonly label: string;
  readonly type: FlowValueType;
  /** Of a choice. */
  readonly options?: readonly {
    readonly value: string;
    readonly label: string;
  }[];
  /** For trying it out. */
  readonly example: FlowValueAnswer;
  /** Where it is in the thing itself, such as `total.amount`. The same as its name without it. */
  readonly from?: string;
}

export type FlowValueType =
  | 'number'
  | 'money'
  | 'text'
  | 'choice'
  | 'yes-no'
  | 'date';
export type FlowValueAnswer = string | number | boolean;
/** What a run knows so far, by name. */
export type FlowValues = Readonly<Record<string, FlowValueAnswer>>;

const options = (all: Readonly<Record<string, string>>) =>
  Object.entries(all).map(([value, label]) => ({ value, label }));

/** What there is to know about each kind of thing a workflow can start with. */
const ABOUT: Readonly<Record<string, readonly FlowValue[]>> = {
  order: [
    { name: 'number', label: 'Order number', type: 'text', example: 'A-10401' },
    {
      name: 'total',
      label: 'Total',
      type: 'money',
      example: 640,
      from: 'total.amount',
    },
    {
      name: 'lines',
      label: 'Different things in it',
      type: 'number',
      example: 2,
      from: 'lines.length',
    },
    { name: 'buyerName', label: 'Buyer', type: 'text', example: 'Ada Field' },
    {
      name: 'sellerName',
      label: 'Seller',
      type: 'text',
      example: 'Harbour Supply',
    },
    {
      name: 'deliveryMode',
      label: 'How it gets there',
      type: 'choice',
      example: 'parcel',
      options: options({
        parcel: 'Parcel',
        freight: 'Freight',
        pickup: 'Pickup',
        digital: 'Download',
      }),
    },
    { name: 'note', label: 'Note', type: 'text', example: 'Please ring twice' },
    {
      name: 'placedAt',
      label: 'Placed',
      type: 'date',
      example: '2026-03-09T12:00:00Z',
    },
  ],
  claim: [
    {
      name: 'subject',
      label: 'Subject',
      type: 'text',
      example: 'The handle is broken',
    },
    {
      name: 'amount',
      label: 'Amount',
      type: 'money',
      example: 85,
      from: 'amount.amount',
    },
    {
      name: 'reason',
      label: 'Reason',
      type: 'choice',
      example: 'damaged',
      options: options({
        'not-arrived': 'It never arrived',
        'not-as-described': 'Not as described',
        damaged: 'Damaged',
        'changed-mind': 'Changed their mind',
      }),
    },
    {
      name: 'wish',
      label: 'What they want',
      type: 'choice',
      example: 'refund',
      options: options({
        refund: 'Money back',
        'partial-refund': 'Part of the money back',
        replacement: 'A replacement',
        repair: 'A repair',
      }),
    },
    {
      name: 'openedByName',
      label: 'Opened by',
      type: 'text',
      example: 'Ada Field',
    },
    { name: 'orderName', label: 'Order', type: 'text', example: 'A-10401' },
  ],
  listing: [
    { name: 'title', label: 'Title', type: 'text', example: 'Oak table' },
    {
      name: 'price',
      label: 'Price',
      type: 'money',
      example: 240,
      from: 'price.amount',
    },
    {
      name: 'categoryName',
      label: 'Category',
      type: 'text',
      example: 'Tables',
    },
    {
      name: 'sellerName',
      label: 'Seller',
      type: 'text',
      example: 'Harbour Supply',
    },
    {
      name: 'pictures',
      label: 'Pictures',
      type: 'number',
      example: 3,
      from: 'pictures.length',
    },
    {
      name: 'quantity',
      label: 'How many there are',
      type: 'number',
      example: 4,
    },
    { name: 'sponsored', label: 'Sponsored', type: 'yes-no', example: false },
  ],
  offer: [
    {
      name: 'listingName',
      label: 'Listing',
      type: 'text',
      example: 'Oak table',
    },
    {
      name: 'amount',
      label: 'Offer',
      type: 'money',
      example: 200,
      from: 'amount.amount',
    },
    {
      name: 'askingPrice',
      label: 'Asking price',
      type: 'money',
      example: 240,
      from: 'askingPrice.amount',
    },
    { name: 'buyerName', label: 'Buyer', type: 'text', example: 'Ada Field' },
    {
      name: 'message',
      label: 'Message',
      type: 'text',
      example: 'Would you take less?',
    },
  ],
  review: [
    { name: 'rating', label: 'Stars', type: 'number', example: 2 },
    { name: 'text', label: 'Text', type: 'text', example: 'It came late.' },
    {
      name: 'authorName',
      label: 'Written by',
      type: 'text',
      example: 'Ada Field',
    },
    {
      name: 'listingName',
      label: 'Listing',
      type: 'text',
      example: 'Oak table',
    },
    {
      name: 'verified',
      label: 'Really bought it',
      type: 'yes-no',
      example: true,
    },
  ],
  case: [
    {
      name: 'subject',
      label: 'Subject',
      type: 'text',
      example: 'Where is my parcel?',
    },
    {
      name: 'topic',
      label: 'Topic',
      type: 'choice',
      example: 'order',
      options: options({
        account: 'Account',
        order: 'Order',
        payment: 'Payment',
        listing: 'Listing',
        other: 'Something else',
      }),
    },
    {
      name: 'priority',
      label: 'Priority',
      type: 'choice',
      example: 'urgent',
      options: options({ low: 'Low', normal: 'Normal', urgent: 'Urgent' }),
    },
    {
      name: 'openedByName',
      label: 'Opened by',
      type: 'text',
      example: 'Ada Field',
    },
  ],
  'stock-item': [
    { name: 'itemName', label: 'Item', type: 'text', example: 'Oak table' },
    {
      name: 'placeName',
      label: 'Storage place',
      type: 'text',
      example: 'A-01-1',
    },
    { name: 'quantity', label: 'In stock', type: 'number', example: 3 },
    { name: 'reorderAt', label: 'Reorder at', type: 'number', example: 5 },
    { name: 'reorderTo', label: 'Fill up to', type: 'number', example: 40 },
  ],
};

/** What a workflow knows about whatever started it. */
export function valuesAbout(kind: string | undefined): readonly FlowValue[] {
  return (kind && ABOUT[kind]) || [];
}

/** Takes what a workflow may know out of the thing itself. Nothing else gets into a run. */
export function readValues(
  known: readonly FlowValue[],
  thing: Readonly<Record<string, unknown>>,
): FlowValues {
  return Object.fromEntries(
    known.flatMap(({ name, from = name }) => {
      const value = from
        .split('.')
        .reduce<unknown>(
          (part, key) =>
            (part as Record<string, unknown> | null | undefined)?.[key],
          thing,
        );
      return isAnswer(value) ? [[name, value]] : [];
    }),
  );
}

/** What it can be tried with. */
export function exampleValues(known: readonly FlowValue[]): FlowValues {
  return Object.fromEntries(known.map(({ name, example }) => [name, example]));
}

const isAnswer = (value: unknown): value is FlowValueAnswer =>
  ['string', 'number', 'boolean'].includes(typeof value);

const MENTION = /\{([\w.-]+)\}/g;

/** `Look at {number}` becomes `Look at A-10401`. What nobody knows stays as it is. */
export function fillIn(text: string, values: FlowValues): string {
  return text.replace(MENTION, (whole, name: string) =>
    Object.hasOwn(values, name) ? String(values[name]) : whole,
  );
}

/** The names a text mentions. */
export function mentionedIn(text: string): readonly string[] {
  return [...text.matchAll(MENTION)].map(([, name]) => name);
}
