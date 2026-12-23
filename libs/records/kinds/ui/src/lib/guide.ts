import {
  GuideCard,
  GuideHighlight,
  GuideInspector,
  GuideLabel,
  GuideRow,
  GuideTile,
  GuideWays,
} from '@marketplace/entities/guide/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws guides. */
export const guideViews: RecordViews = {
  input: 'guide',
  inputs: 'guides',
  ways: GuideWays,
  row: GuideRow,
  card: GuideCard,
  label: GuideLabel,
  inspector: GuideInspector,
  looks: [GuideLabel, GuideHighlight, GuideCard, GuideTile],
};
