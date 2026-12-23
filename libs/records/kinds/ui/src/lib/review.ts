import {
  ReviewCard,
  ReviewHighlight,
  ReviewInspector,
  ReviewLabel,
  ReviewRow,
  ReviewTile,
  ReviewWays,
} from '@marketplace/entities/review/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws reviews. */
export const reviewViews: RecordViews = {
  input: 'review',
  inputs: 'reviews',
  ways: ReviewWays,
  row: ReviewRow,
  card: ReviewCard,
  label: ReviewLabel,
  inspector: ReviewInspector,
  looks: [ReviewLabel, ReviewHighlight, ReviewCard, ReviewTile],
};
