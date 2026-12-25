import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { App, AppDraft } from '@marketplace/entities/app/model';
import {
  AppLoader,
  AppRepository,
} from '@marketplace/entities/app/data-access';
import { BusinessRuleLoader } from '@marketplace/entities/business-rule/data-access';

/** Rule patterns others already got right. */
@Service()
export class RuleLibraryStore extends KindStore<App, AppDraft> {
  protected readonly domain = 'rules-engine/rule-library';
  protected readonly loader = inject(AppLoader);
  protected readonly repository = inject(AppRepository);
  protected override readonly moves = ['live', 'paused'] as const;
  readonly businessRules = moreOf(BusinessRuleLoader);
  readonly businessRule = oneOf(BusinessRuleLoader);
}
