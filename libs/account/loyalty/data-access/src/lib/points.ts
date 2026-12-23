import { Service, computed, inject, resource } from '@angular/core';
import { LoyaltyAnswer } from '@marketplace/account/loyalty/util';
import { ApiClient } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Session } from '@marketplace/core/session/util';

/** The points of whoever is signed in. One answer for everything on a page. */
@Service()
export class Points {
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly session = inject(Session);

  /** Nothing for visitors, who have no points. */
  readonly answer = resource({
    params: () => {
      const person = this.session.user()?.id;
      const { market } = this.market.configuration();
      return person ? { person, market } : undefined;
    },
    loader: () => this.api.get<LoyaltyAnswer>(this.path()),
  });
  readonly current = computed(() =>
    this.answer.hasValue() ? this.answer.value() : undefined,
  );

  /** Rejects with 409 when somebody spent the points elsewhere meanwhile. */
  async take(rewardId: string): Promise<void> {
    this.answer.set(
      await this.api.post<LoyaltyAnswer>(this.path(`/rewards/${rewardId}`)),
    );
  }

  private path(what = ''): string {
    const { market } = this.market.configuration();
    return `markets/${market}/areas/account/loyalty${what}`;
  }
}
