import { KindViews } from '@marketplace/core/kinds/util';
import { Policy, POLICY_KIND } from '@marketplace/entities/policy/model';
import { PolicyHighlight } from './policy-highlight/policy-highlight';

/** What only policies have, for the views and pages that all kinds share. */
export const POLICY_VIEWS: KindViews<Policy> = {
  kind: POLICY_KIND,
  highlight: PolicyHighlight,
};
