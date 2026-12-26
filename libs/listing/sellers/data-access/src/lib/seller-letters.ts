import { Service, inject } from '@angular/core';
import { ApiClient } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';

export interface SellerLetter {
  readonly name: string;
  readonly email: string;
  readonly phone?: string;
  readonly text: string;
  readonly listingId?: string;
}

/** Reaches a seller without an account: they answer by e-mail or phone. */
@Service()
export class SellerLetters {
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);

  async send(sellerId: string, letter: SellerLetter): Promise<void> {
    const { market } = this.market.configuration();
    const seller = encodeURIComponent(sellerId);
    await this.api.post(
      `markets/${market}/areas/selling/shops/${seller}/letters`,
      letter,
    );
  }
}
