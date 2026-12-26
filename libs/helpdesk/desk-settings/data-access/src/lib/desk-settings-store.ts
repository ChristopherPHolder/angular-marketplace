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
import { FormLoader } from '@marketplace/entities/form/data-access';

/** Forms and rules that shape how tickets arrive. */
@Service()
export class DeskSettingsStore extends KindStore<
  BusinessRule,
  BusinessRuleDraft
> {
  protected readonly domain = 'helpdesk/desk-settings';
  protected readonly loader = inject(BusinessRuleLoader);
  protected readonly repository = inject(BusinessRuleRepository);
  protected override readonly moves = ['testing', 'live', 'off'] as const;
  readonly forms = moreOf(FormLoader);
  readonly form = oneOf(FormLoader);
}
