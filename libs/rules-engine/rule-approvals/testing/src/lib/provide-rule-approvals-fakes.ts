import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { LayoutRegistry } from '@marketplace/core/layout/util';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { ApprovalRule } from '@marketplace/entities/approval-rule/model';
import {
  ApprovalRuleRepositoryFake,
  approvalRuleMother,
  provideApprovalRuleRepositoryFake,
} from '@marketplace/entities/approval-rule/testing';
import { BusinessRule } from '@marketplace/entities/business-rule/model';
import {
  BusinessRuleRepositoryFake,
  businessRuleMother,
  provideBusinessRuleRepositoryFake,
} from '@marketplace/entities/business-rule/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface RuleApprovalsSeed {
  readonly approvalRules?: readonly ApprovalRule[];
  readonly businessRules?: readonly BusinessRule[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideRuleApprovalsFakes({ approvalRules: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(ApprovalRuleRepositoryFake).refuse(500)`.
 */
export function provideRuleApprovalsFakes(
  seed: RuleApprovalsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'rules-engine.rule-approvals.view',
        'rules-engine.rule-approvals.manage',
      ],
    }),
    provideTrackerFake(),
    provideWidgetRegistryFake(),
    {
      // Nobody arranged these pages, so they show only their own content.
      provide: LayoutRegistry,
      useValue: {
        find: () => undefined,
        load: () => Promise.reject(new Error('No layouts here')),
      } satisfies LayoutRegistry,
    },
    provideApprovalRuleRepositoryFake(),
    provideBusinessRuleRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(ApprovalRuleRepositoryFake).setApprovalRules(
        seed.approvalRules ?? approvalRuleMother.list(5),
      );
      inject(BusinessRuleRepositoryFake).setBusinessRules(
        seed.businessRules ?? businessRuleMother.list(5),
      );
    }),
  ]);
}
