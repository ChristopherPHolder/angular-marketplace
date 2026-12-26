import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Company, CompanyDraft } from '@marketplace/entities/company/model';
import {
  CompanyLoader,
  CompanyRepository,
} from '@marketplace/entities/company/data-access';
import { RewardLoader } from '@marketplace/entities/reward/data-access';

/** Firms that send gifts to their people. */
@Service()
export class GiftProgramsStore extends KindStore<Company, CompanyDraft> {
  protected readonly domain = 'rewards/gift-programs';
  protected readonly loader = inject(CompanyLoader);
  protected readonly repository = inject(CompanyRepository);
  protected override readonly moves = ['active', 'paused', 'ended'] as const;
  readonly rewards = moreOf(RewardLoader);
  readonly reward = oneOf(RewardLoader);
}
