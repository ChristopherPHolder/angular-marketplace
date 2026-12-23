import {
  CoverCard,
  CoverHighlight,
  CoverInspector,
  CoverLabel,
  CoverRow,
  CoverWays,
} from '@marketplace/entities/cover/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws covers. */
export const coverViews: RecordViews = {
  input: 'cover',
  inputs: 'covers',
  ways: CoverWays,
  row: CoverRow,
  card: CoverCard,
  label: CoverLabel,
  inspector: CoverInspector,
  looks: [CoverLabel, CoverHighlight, CoverCard],
};
