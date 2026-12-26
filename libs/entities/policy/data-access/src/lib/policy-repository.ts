import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Policy,
  PolicyDraft,
  POLICY_KIND,
} from '@marketplace/entities/policy/model';

/** The policies of the current market, from our own backend. */
@Service()
export class PolicyRepository extends KindRepository<Policy, PolicyDraft> {
  readonly kind = POLICY_KIND;
}
