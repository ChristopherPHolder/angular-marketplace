/** Points for what people buy. What is missing is the usual, see `loyaltyProgramOf()`. */
export interface LoyaltyRules {
  /** For each euro, dollar or whatever the market counts in. */
  readonly pointsPerUnit?: number;
  /** After this, points nobody used are gone. */
  readonly validMonths?: number;
  readonly levels?: readonly {
    readonly name: string;
    /** Points in the last twelve months. One level has to start at 0. */
    readonly from: number;
    readonly perks: readonly string[];
    /** Points count this many times. */
    readonly factor?: number;
  }[];
  readonly rewards?: readonly {
    readonly id: string;
    readonly name: string;
    readonly text?: string;
    readonly points: number;
    readonly kind: 'free-delivery' | 'amount' | 'percentage' | 'gift';
    /** How much less, for `amount` and `percentage`. */
    readonly value?: number;
  }[];
}
