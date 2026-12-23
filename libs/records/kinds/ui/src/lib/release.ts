import {
  ReleaseCard,
  ReleaseHighlight,
  ReleaseInspector,
  ReleaseLabel,
  ReleaseRow,
  ReleaseWays,
} from '@marketplace/entities/release/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws releases. */
export const releaseViews: RecordViews = {
  input: 'release',
  inputs: 'releases',
  ways: ReleaseWays,
  row: ReleaseRow,
  card: ReleaseCard,
  label: ReleaseLabel,
  inspector: ReleaseInspector,
  looks: [ReleaseLabel, ReleaseHighlight, ReleaseCard],
};
