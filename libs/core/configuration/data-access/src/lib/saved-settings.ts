import { Service, inject } from '@angular/core';
import { ApiClient } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';

export type SettingValues = Readonly<Record<string, unknown>>;

/**
 * What somebody set on a page, kept by the backend. On pages of the staff it is
 * the same for everybody who works on this market, elsewhere everybody has
 * their own. Whatever comes back may be old or incomplete, so read it with care.
 */
@Service()
export class SavedSettings {
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);

  /** @param page as in the plan: `operations/moderation/house-rules` */
  read(page: string): Promise<SettingValues> {
    return this.api.get<SettingValues>(this.path(page));
  }

  save(page: string, values: SettingValues): Promise<SettingValues> {
    return this.api.put<SettingValues>(this.path(page), values);
  }

  private path(page: string): string {
    return `markets/${this.market.configuration().market}/settings/${page}`;
  }
}
