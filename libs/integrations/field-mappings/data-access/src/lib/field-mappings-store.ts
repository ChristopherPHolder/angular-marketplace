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
import { SourceConnectionLoader } from '@marketplace/entities/source-connection/data-access';

/** Which of their fields is which of ours. */
@Service()
export class FieldMappingsStore extends KindStore<
  BusinessRule,
  BusinessRuleDraft
> {
  protected readonly domain = 'integrations/field-mappings';
  protected readonly loader = inject(BusinessRuleLoader);
  protected readonly repository = inject(BusinessRuleRepository);
  protected override readonly moves = ['testing', 'live', 'off'] as const;
  readonly sourceConnections = moreOf(SourceConnectionLoader);
  readonly sourceConnection = oneOf(SourceConnectionLoader);
}
