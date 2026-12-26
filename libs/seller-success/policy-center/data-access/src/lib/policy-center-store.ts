import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Policy, PolicyDraft } from '@marketplace/entities/policy/model';
import {
  PolicyLoader,
  PolicyRepository,
} from '@marketplace/entities/policy/data-access';
import { SellerLoader } from '@marketplace/entities/seller/data-access';

/** The rules for selling here. */
@Service()
export class PolicyCenterStore extends KindStore<Policy, PolicyDraft> {
  protected readonly domain = 'seller-success/policy-center';
  protected readonly loader = inject(PolicyLoader);
  protected readonly repository = inject(PolicyRepository);
  readonly sellers = moreOf(SellerLoader);
  readonly seller = oneOf(SellerLoader);
}
