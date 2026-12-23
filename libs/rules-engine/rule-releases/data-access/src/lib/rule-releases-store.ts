import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { BusinessRuleLoader } from '@marketplace/entities/business-rule/data-access';
import { BusinessRule } from '@marketplace/entities/business-rule/model';
import { ReleaseLoader } from '@marketplace/entities/release/data-access';
import { Release } from '@marketplace/entities/release/model';

/** Finds what the rule releases of a page show. */
@Service()
export class RuleReleasesStore {
  private readonly releasesLoader = inject(ReleaseLoader);
  private readonly businessRulesLoader = inject(BusinessRuleLoader);

  releases(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Release> | undefined> {
    return this.releasesLoader.list(request);
  }

  release(id: () => string | undefined): ResourceRef<Release | undefined> {
    return this.releasesLoader.one(id);
  }

  businessRules(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<BusinessRule> | undefined> {
    return this.businessRulesLoader.list(request);
  }

  businessRule(
    id: () => string | undefined,
  ): ResourceRef<BusinessRule | undefined> {
    return this.businessRulesLoader.one(id);
  }
}
