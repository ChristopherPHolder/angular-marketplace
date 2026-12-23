import {
  CaseCard,
  CaseHighlight,
  CaseInspector,
  CaseLabel,
  CaseRow,
  CaseTile,
  CaseWays,
} from '@marketplace/entities/case/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws cases. */
export const caseViews: RecordViews = {
  input: 'case',
  inputs: 'cases',
  ways: CaseWays,
  row: CaseRow,
  card: CaseCard,
  label: CaseLabel,
  inspector: CaseInspector,
  looks: [CaseLabel, CaseHighlight, CaseCard, CaseTile],
};
