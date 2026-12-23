import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { CampaignLoader } from '@marketplace/entities/campaign/data-access';
import { Campaign } from '@marketplace/entities/campaign/model';
import { UserLoader } from '@marketplace/entities/user/data-access';
import { User } from '@marketplace/entities/user/model';

/** Finds what the referral program of a page show. */
@Service()
export class ReferralProgramStore {
  private readonly campaignsLoader = inject(CampaignLoader);
  private readonly usersLoader = inject(UserLoader);

  campaigns(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Campaign> | undefined> {
    return this.campaignsLoader.list(request);
  }

  campaign(id: () => string | undefined): ResourceRef<Campaign | undefined> {
    return this.campaignsLoader.one(id);
  }

  users(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<User> | undefined> {
    return this.usersLoader.list(request);
  }

  user(id: () => string | undefined): ResourceRef<User | undefined> {
    return this.usersLoader.one(id);
  }
}
