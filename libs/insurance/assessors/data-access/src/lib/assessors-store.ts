import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Partner, PartnerDraft } from '@marketplace/entities/partner/model';
import {
  PartnerLoader,
  PartnerRepository,
} from '@marketplace/entities/partner/data-access';
import { TaskLoader } from '@marketplace/entities/task/data-access';

/** Experts who inspect the damage. */
@Service()
export class AssessorsStore extends KindStore<Partner, PartnerDraft> {
  protected readonly domain = 'insurance/assessors';
  protected readonly loader = inject(PartnerLoader);
  protected readonly repository = inject(PartnerRepository);
  protected override readonly moves = ['active', 'paused', 'ended'] as const;
  readonly tasks = moreOf(TaskLoader);
  readonly task = oneOf(TaskLoader);
}
