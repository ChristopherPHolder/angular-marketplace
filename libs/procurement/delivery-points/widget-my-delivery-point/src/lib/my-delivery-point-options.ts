/** What a market can choose about this widget. */
export interface MyDeliveryPointOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MY_DELIVERY_POINT_DEFAULTS: MyDeliveryPointOptions = {
  title: 'My delivery point',
  count: 1,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMyDeliveryPointOptions(
  options: Partial<MyDeliveryPointOptions> = {},
): MyDeliveryPointOptions {
  const chosen = { ...MY_DELIVERY_POINT_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
