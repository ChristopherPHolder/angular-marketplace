import {
  Closing,
  ClosingRequest,
  closingFrom,
  isDue,
} from '@marketplace/account/privacy/util';
import { AreaMarket } from '@marketplace/server/plugins';

type Asked = Closing & ClosingRequest;

/**
 * Accounts that are going to close, by market and person. In memory, like
 * everything the demo keeps.
 */
export class Closings {
  private readonly asked = new Map<AreaMarket, Map<string, Asked>>();

  constructor(private readonly now: () => Date = () => new Date()) {}

  of(market: AreaMarket, personId: string): Closing | undefined {
    const asked = this.asked.get(market)?.get(personId);
    return asked && { askedAt: asked.askedAt, closesAt: asked.closesAt };
  }

  ask(market: AreaMarket, personId: string, request: ClosingRequest): Closing {
    const closing = this.of(market, personId) ?? closingFrom(this.now());
    const all = this.asked.get(market) ?? new Map<string, Asked>();
    this.asked.set(market, all.set(personId, { ...request, ...closing }));
    return closing;
  }

  takeBack(market: AreaMarket, personId: string): void {
    this.asked.get(market)?.delete(personId);
  }

  /** Really closes those whose time is over. */
  async closeDue(): Promise<void> {
    for (const [market, all] of this.asked) {
      for (const [personId, closing] of all) {
        if (!isDue(closing, this.now())) continue;
        // It is what they asked for, so the history has it from them.
        const user = await market.people.find(personId);
        await market.data.change(
          'user',
          personId,
          { status: 'closed' },
          { user },
        );
        all.delete(personId);
      }
    }
  }
}
