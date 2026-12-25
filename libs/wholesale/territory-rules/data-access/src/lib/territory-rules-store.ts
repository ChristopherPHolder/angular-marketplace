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
import { DeliveryAreaLoader } from '@marketplace/entities/delivery-area/data-access';

/** Who may sell where. */
@Service()
export class TerritoryRulesStore extends KindStore<
  BusinessRule,
  BusinessRuleDraft
> {
  protected readonly domain = 'wholesale/territory-rules';
  protected readonly loader = inject(BusinessRuleLoader);
  protected readonly repository = inject(BusinessRuleRepository);
  protected override readonly moves = ['testing', 'live', 'off'] as const;
  readonly deliveryAreas = moreOf(DeliveryAreaLoader);
  readonly deliveryArea = oneOf(DeliveryAreaLoader);
}
