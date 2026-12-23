import {
  ClaimCard,
  ClaimHighlight,
  ClaimInspector,
  ClaimLabel,
  ClaimRow,
  ClaimTile,
  ClaimWays,
} from '@marketplace/entities/claim/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws claims. */
export const claimViews: RecordViews = {
  input: 'claim',
  inputs: 'claims',
  ways: ClaimWays,
  row: ClaimRow,
  card: ClaimCard,
  label: ClaimLabel,
  inspector: ClaimInspector,
  looks: [ClaimLabel, ClaimHighlight, ClaimCard, ClaimTile],
};
