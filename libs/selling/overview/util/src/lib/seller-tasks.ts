export type SellerTaskKind =
  | 'pack'
  | 'return'
  | 'offer'
  | 'rejected'
  | 'sold-out'
  | 'draft';

/** Something that stands still until the seller does something. */
export interface SellerTask {
  readonly kind: SellerTaskKind;
  /** For one of them, and for more. */
  readonly label: string;
  /** What happens when nobody does it. */
  readonly why: string;
  readonly path: string;
  readonly params?: Readonly<Record<string, string>>;
  readonly isUrgent: boolean;
  /** Without this domain there is no such task. */
  readonly module: string;
}

/** In the order they cost money when they wait. */
export const SELLER_TASKS: readonly SellerTask[] = [
  {
    kind: 'return',
    label: 'Returns to answer',
    why: 'After three days we decide without you.',
    path: 'selling/returns-received',
    params: { stage: 'answer' },
    isUrgent: true,
    module: 'selling/returns-received',
  },
  {
    kind: 'pack',
    label: 'Sales to pack',
    why: 'They leave within two days. Buyers count on it.',
    path: 'selling/sales',
    params: { stage: 'to-pack' },
    isUrgent: true,
    module: 'selling/sales',
  },
  {
    kind: 'offer',
    label: 'Offers to answer',
    why: 'An offer is over after two days.',
    path: 'selling/offers-received',
    isUrgent: false,
    module: 'selling/offers-received',
  },
  {
    kind: 'rejected',
    label: 'Listings we couldn’t accept',
    why: 'Mostly a photo or a word. Then they go online.',
    path: 'selling/inventory',
    params: { status: 'rejected' },
    isUrgent: false,
    module: 'selling/inventory',
  },
  {
    kind: 'sold-out',
    label: 'Out of stock',
    why: 'Nobody can buy them until you say there are more.',
    path: 'selling/inventory',
    params: { status: 'live', quantity: '0' },
    isUrgent: false,
    module: 'selling/inventory',
  },
  {
    kind: 'draft',
    label: 'Drafts to finish',
    why: 'Nobody sees them yet.',
    path: 'selling/editor/drafts',
    isUrgent: false,
    module: 'selling/editor',
  },
];

export interface CountedTask extends SellerTask {
  readonly count: number;
}

/** Only what there is something to do about. Nothing as long as one isn’t counted. */
export function openTasks(
  counts: Readonly<Partial<Record<SellerTaskKind, number>>>,
): readonly CountedTask[] {
  return SELLER_TASKS.flatMap((task) => {
    const count = counts[task.kind];
    return count ? [{ ...task, count }] : [];
  });
}
