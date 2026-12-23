import {
  BusinessRuleCard,
  BusinessRuleHighlight,
  BusinessRuleInspector,
  BusinessRuleLabel,
  BusinessRuleRow,
  BusinessRuleTile,
  BusinessRuleWays,
} from '@marketplace/entities/business-rule/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws rules. */
export const businessRuleViews: RecordViews = {
  input: 'businessRule',
  inputs: 'businessRules',
  ways: BusinessRuleWays,
  row: BusinessRuleRow,
  card: BusinessRuleCard,
  label: BusinessRuleLabel,
  inspector: BusinessRuleInspector,
  looks: [
    BusinessRuleLabel,
    BusinessRuleHighlight,
    BusinessRuleCard,
    BusinessRuleTile,
  ],
};
