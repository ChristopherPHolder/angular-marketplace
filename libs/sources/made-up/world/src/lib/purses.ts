/** What somebody pays with. */
export interface Purse {
  /** The last four digits of the card or bank account. */
  readonly digits: number;
  /** Others pay with it as well, and whoever it belongs to doesn't know. */
  readonly isStolen: boolean;
}

/** Three of all buyers have the same card. The fraud desk should find them. */
const HAVE_THE_STOLEN_ONE: readonly number[] = [6, 7, 8];
const STOLEN: Purse = { digits: 4207, isStolen: true };

/** The same purse for the same person each time the server starts. */
export function pursesOf(
  buyerIds: readonly string[],
): (buyerId: string) => Purse {
  const buyers = [...new Set(buyerIds)];
  return (buyerId) => {
    const index = buyers.indexOf(buyerId);
    return HAVE_THE_STOLEN_ONE.includes(index)
      ? STOLEN
      : { digits: 1000 + ((index * 739) % 9000), isStolen: false };
  };
}
