import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Release, ReleaseDraft } from '@marketplace/entities/release/model';
import {
  ReleaseLoader,
  ReleaseRepository,
} from '@marketplace/entities/release/data-access';
import { BusinessRuleLoader } from '@marketplace/entities/business-rule/data-access';

/** Putting approved rules to work, and taking them back. */
@Service()
export class RuleReleasesStore extends KindStore<Release, ReleaseDraft> {
  protected readonly domain = 'rules-engine/rule-releases';
  protected readonly loader = inject(ReleaseLoader);
  protected readonly repository = inject(ReleaseRepository);
  readonly businessRules = moreOf(BusinessRuleLoader);
  readonly businessRule = oneOf(BusinessRuleLoader);
}
