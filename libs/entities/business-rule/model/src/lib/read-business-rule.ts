import type { BusinessRule } from './business-rule';
import {
  BUSINESS_RULE_AREA_OPTIONS,
  BUSINESS_RULE_STATUSES,
} from './business-rule-options';
import { moment, number, object, oneOf, text } from './readers';

const read = object<BusinessRule>(
  {
    id: text,
    status: oneOf(BUSINESS_RULE_STATUSES),
    name: text,
    area: oneOf(BUSINESS_RULE_AREA_OPTIONS),
    condition: text,
    outcome: text,
    priority: number,
    ownerId: text,
    ownerName: text,
    matches: number,
  },
  {
    validFrom: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readBusinessRule(value: unknown): BusinessRule | undefined {
  return read(value);
}
