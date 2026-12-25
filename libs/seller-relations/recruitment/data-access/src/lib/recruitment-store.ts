import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Company, CompanyDraft } from '@marketplace/entities/company/model';
import {
  CompanyLoader,
  CompanyRepository,
} from '@marketplace/entities/company/data-access';
import { CampaignLoader } from '@marketplace/entities/campaign/data-access';

/** Businesses we want to sell here. */
@Service()
export class RecruitmentStore extends KindStore<Company, CompanyDraft> {
  protected readonly domain = 'seller-relations/recruitment';
  protected readonly loader = inject(CompanyLoader);
  protected readonly repository = inject(CompanyRepository);
  protected override readonly moves = ['active', 'ended'] as const;
  readonly campaigns = moreOf(CampaignLoader);
  readonly campaign = oneOf(CampaignLoader);
}
