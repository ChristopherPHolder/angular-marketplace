import {
  SeasonCard,
  SeasonHighlight,
  SeasonInspector,
  SeasonLabel,
  SeasonRow,
  SeasonWays,
} from '@marketplace/entities/season/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws season tickets. */
export const seasonViews: RecordViews = {
  input: 'season',
  inputs: 'seasons',
  ways: SeasonWays,
  row: SeasonRow,
  card: SeasonCard,
  label: SeasonLabel,
  inspector: SeasonInspector,
  looks: [SeasonLabel, SeasonHighlight, SeasonCard],
};
