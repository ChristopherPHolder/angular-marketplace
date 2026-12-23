import {
  LiveShowCard,
  LiveShowHighlight,
  LiveShowInspector,
  LiveShowLabel,
  LiveShowRow,
  LiveShowTile,
  LiveShowWays,
} from '@marketplace/entities/live-show/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws live shows. */
export const liveShowViews: RecordViews = {
  input: 'liveShow',
  inputs: 'liveShows',
  ways: LiveShowWays,
  row: LiveShowRow,
  card: LiveShowCard,
  label: LiveShowLabel,
  inspector: LiveShowInspector,
  looks: [LiveShowLabel, LiveShowHighlight, LiveShowCard, LiveShowTile],
};
