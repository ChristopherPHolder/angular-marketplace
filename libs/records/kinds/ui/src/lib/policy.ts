import {
  PolicyCard,
  PolicyHighlight,
  PolicyInspector,
  PolicyLabel,
  PolicyRow,
  PolicyTile,
  PolicyWays,
} from '@marketplace/entities/policy/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws policies. */
export const policyViews: RecordViews = {
  input: 'policy',
  inputs: 'policies',
  ways: PolicyWays,
  row: PolicyRow,
  card: PolicyCard,
  label: PolicyLabel,
  inspector: PolicyInspector,
  looks: [PolicyLabel, PolicyHighlight, PolicyCard, PolicyTile],
};
