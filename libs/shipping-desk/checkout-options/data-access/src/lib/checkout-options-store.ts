import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  BusinessRule,
  BusinessRuleDraft,
} from '@marketplace/entities/business-rule/model';
import {
  BusinessRuleLoader,
  BusinessRuleRepository,
} from '@marketplace/entities/business-rule/data-access';
import { CarrierLoader } from '@marketplace/entities/carrier/data-access';

/** The delivery choices a buyer sees. */
@Service()
export class CheckoutOptionsStore extends KindStore<
  BusinessRule,
  BusinessRuleDraft
> {
  protected readonly domain = 'shipping-desk/checkout-options';
  protected readonly loader = inject(BusinessRuleLoader);
  protected readonly repository = inject(BusinessRuleRepository);
  readonly carriers = moreOf(CarrierLoader);
  readonly carrier = oneOf(CarrierLoader);
}
