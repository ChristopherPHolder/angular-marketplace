import { Service, inject } from '@angular/core';
import { ApiClient } from '@marketplace/core/api/util';
import { Company, NewShop, SessionUser } from '@marketplace/core/session/util';
import { SessionLoader } from './session-loader';

/** For whom somebody acts: one of their companies, or themselves. */
@Service()
export class Companies {
  private readonly api = inject(ApiClient);
  private readonly session = inject(SessionLoader);

  /** Those they belong to. */
  list(): Promise<readonly Company[]> {
    return this.api.get('session/companies');
  }

  /** A shop of their own, where nobody has to look at it first. They act for it from now on. */
  async open(market: string, shop: NewShop): Promise<void> {
    const { id } = await this.api.post<{ readonly id: string }>(
      `markets/${market}/areas/selling/shops`,
      shop,
    );
    await this.actFor(id);
  }

  /**
   * They may do other things from now on. What is on the page was loaded for
   * the one before, so go somewhere else afterwards.
   *
   * @param id nothing to act for themselves
   */
  async actFor(id: string | undefined): Promise<void> {
    const user = await this.api.put<SessionUser>('session/companies/current', {
      id: id ?? null,
    });
    this.session.use(user);
  }
}
