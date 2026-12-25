import { describeKind } from '@marketplace/core/kinds/util';

import type { BusinessRule } from './business-rule';
import {
  BUSINESS_RULE_AREA_OPTIONS,
  BUSINESS_RULE_STATUSES,
} from './business-rule-options';

/** Everything the shared views, pages, stores and sources know about rules. */
export const BUSINESS_RULE_KIND = describeKind<BusinessRule>({
  name: 'business-rule',
  plural: 'business-rules',
  label: 'Rule',
  labelMany: 'Rules',
  icon: 'workflow',
  title: 'name',
  sort: 'priority',
  search: ['name', 'condition', 'outcome', 'ownerName'],
  statuses: BUSINESS_RULE_STATUSES,
  way: ['draft', 'testing', 'live'],
  look: {
    subtitle: 'ownerName',
    facts: ['area', 'priority', 'matches'],
    moment: 'validFrom',
    highlighted: ['condition', 'outcome'],
  },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    {
      name: 'area',
      label: 'Area',
      kind: 'choice',
      options: BUSINESS_RULE_AREA_OPTIONS,
    },
    { name: 'condition', label: 'When', kind: 'text' },
    { name: 'outcome', label: 'Then', kind: 'text' },
    { name: 'priority', label: 'Order', kind: 'number' },
    {
      name: 'ownerId',
      label: 'Looked after by',
      kind: 'reference',
      to: 'user',
      nameField: 'ownerName',
      isOwner: true,
    },
    { name: 'validFrom', label: 'Valid from', kind: 'date', optional: true },
    { name: 'matches', label: 'Applied', kind: 'number', system: true },
  ],
});
