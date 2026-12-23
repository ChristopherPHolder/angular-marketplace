import { Service, inject, resource, signal } from '@angular/core';
import { ApiClient } from '@marketplace/core/api/util';
import {
  MarketStore,
  PersonalLayers,
  SettingDocument,
} from '@marketplace/core/configuration/util';
import { Overview } from '@marketplace/operations/personalisation/util';

/** Groups, and what the market, they and people get, as operators manage it. */
@Service()
export class PersonalisationStore {
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  overview() {
    return resource({
      params: () => ({ path: this.path(), version: this.version() }),
      loader: ({ params }) => this.api.get<Overview>(params.path),
    });
  }

  /** What one person ends up with. */
  layersOf(personId: () => string) {
    return resource({
      params: () => ({
        path: `${this.path()}/people/${encodeURIComponent(personId())}`,
        version: this.version(),
      }),
      loader: ({ params }) => this.api.get<PersonalLayers>(params.path),
    });
  }

  async saveGroup(
    id: string,
    label: string,
    members: readonly string[],
  ): Promise<void> {
    await this.api.put(`${this.path()}/groups/${id}`, { label, members });
    this.refresh();
  }

  async removeGroup(id: string): Promise<void> {
    await this.api.delete(`${this.path()}/groups/${id}`);
    this.refresh();
  }

  /** @param owner `market`, `group:<id>` or `person:<id>` */
  async set(
    owner: string,
    subject: string,
    values: SettingDocument | undefined,
  ): Promise<void> {
    const path = `${this.path()}/settings/${encodeURIComponent(owner)}/${encodeURIComponent(subject)}`;
    if (values) await this.api.put(path, values);
    else await this.api.delete(path);
    this.refresh();
  }

  private refresh(): void {
    this.version.update((version) => version + 1);
  }

  private path(): string {
    return `markets/${this.market.configuration().market}/personal/operator`;
  }
}
