import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Seller, SellerDraft } from '@marketplace/entities/seller/model';
import {
  SellerLoader,
  SellerRepository,
} from '@marketplace/entities/seller/data-access';
import { TaskLoader } from '@marketplace/entities/task/data-access';

/** New sellers on the way to their first sale. */
@Service()
export class OnboardingProgramStore extends KindStore<Seller, SellerDraft> {
  protected readonly domain = 'seller-relations/onboarding-program';
  protected readonly loader = inject(SellerLoader);
  protected readonly repository = inject(SellerRepository);
  protected override readonly moves = ['active', 'blocked'] as const;
  readonly tasks = moreOf(TaskLoader);
  readonly task = oneOf(TaskLoader);
}
