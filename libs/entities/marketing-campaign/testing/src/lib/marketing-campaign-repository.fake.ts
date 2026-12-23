import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { MarketingCampaignRepository } from '@marketplace/entities/marketing-campaign/data-access';
import {
  MarketingCampaign,
  MarketingCampaignDraft,
  canMarketingCampaignBecome,
  selectMarketingCampaigns,
} from '@marketplace/entities/marketing-campaign/model';
import { marketingCampaignMother } from './marketing-campaign.mother';

/**
 * Keeps marketing campaigns in memory and really lists, finds and changes them.
 * Tell it what there is with `setMarketingCampaigns()`.
 */
@Service({ autoProvided: false })
export class MarketingCampaignRepositoryFake
  implements
    Pick<MarketingCampaignRepository, keyof MarketingCampaignRepository>
{
  private items: readonly MarketingCampaign[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setMarketingCampaigns(items: readonly MarketingCampaign[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getMarketingCampaigns(): readonly MarketingCampaign[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<MarketingCampaign>> {
    this.check();
    return selectMarketingCampaigns(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly MarketingCampaign[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<MarketingCampaign> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no marketing campaign ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: MarketingCampaignDraft): Promise<MarketingCampaign> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = marketingCampaignMother.build({
      status: 'draft',
      ...draft,
      id,
    });
    this.items = [created, ...this.items];
    return created;
  }

  async change(
    id: string,
    changes: Partial<MarketingCampaignDraft>,
  ): Promise<MarketingCampaign> {
    const before = await this.get(id);
    if (changes.status && !canMarketingCampaignBecome(before, changes.status)) {
      throw new ApiError(
        409,
        `${before.status} can't become ${changes.status}`,
      );
    }
    const after = { ...before, ...changes };
    this.items = this.items.map((one) => (one.id === id ? after : one));
    return after;
  }

  async remove(id: string): Promise<void> {
    await this.get(id);
    this.items = this.items.filter((one) => one.id !== id);
  }

  private check(): void {
    if (this.problem) throw this.problem;
  }
}

export function provideMarketingCampaignRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    MarketingCampaignRepositoryFake,
    {
      provide: MarketingCampaignRepository,
      useExisting: MarketingCampaignRepositoryFake,
    },
  ]);
}
