import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { CampaignRepository } from '@marketplace/entities/campaign/data-access';
import {
  Campaign,
  CampaignDraft,
  canCampaignBecome,
  selectCampaigns,
} from '@marketplace/entities/campaign/model';
import { campaignMother } from './campaign.mother';

/**
 * Keeps campaigns in memory and really lists, finds and changes them.
 * Tell it what there is with `setCampaigns()`.
 */
@Service({ autoProvided: false })
export class CampaignRepositoryFake
  implements Pick<CampaignRepository, keyof CampaignRepository>
{
  private items: readonly Campaign[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setCampaigns(items: readonly Campaign[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getCampaigns(): readonly Campaign[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Campaign>> {
    this.check();
    return selectCampaigns(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Campaign[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Campaign> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no campaign ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: CampaignDraft): Promise<Campaign> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = campaignMother.build({ status: 'draft', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<CampaignDraft>): Promise<Campaign> {
    const before = await this.get(id);
    if (changes.status && !canCampaignBecome(before, changes.status)) {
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

export function provideCampaignRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    CampaignRepositoryFake,
    { provide: CampaignRepository, useExisting: CampaignRepositoryFake },
  ]);
}
