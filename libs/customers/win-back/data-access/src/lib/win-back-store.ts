import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { User, UserDraft } from '@marketplace/entities/user/model';
import {
  UserLoader,
  UserRepository,
} from '@marketplace/entities/user/data-access';
import { SegmentsStore } from '@marketplace/customers/segments/data-access';
import { PromotionLoader } from '@marketplace/entities/promotion/data-access';

/** Customers who stopped coming. */
@Service()
export class WinBackStore extends KindStore<User, UserDraft> {
  protected readonly domain = 'customers/win-back';
  protected readonly loader = inject(UserLoader);
  protected readonly repository = inject(UserRepository);
  protected override readonly leavesTracesIn = [inject(SegmentsStore)];
  readonly promotions = moreOf(PromotionLoader);
  readonly promotion = oneOf(PromotionLoader);
}
