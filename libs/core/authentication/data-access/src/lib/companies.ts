import { Service, inject } from '@angular/core';
import { ApiClient } from '@marketplace/core/api/util';
import { Company } from '@marketplace/core/authentication/util';
import { SessionLoader } from '@marketplace/core/session/data-access';
import { SessionUser } from '@marketplace/core/session/util';

/** For whom somebody acts: one of their companies, or themselves. */
@Service()
export class Companies {
  private readonly api = inject(ApiClient);
  private readonly session = inject(SessionLoader);

  /** Those they belong to. */
  list(): Promise<readonly Company[]> {
    return this.api.get('session/companies');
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
