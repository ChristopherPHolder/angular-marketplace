import {
  PartnerCard,
  PartnerHighlight,
  PartnerInspector,
  PartnerLabel,
  PartnerRow,
  PartnerTile,
  PartnerWays,
} from '@marketplace/entities/partner/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws partners. */
export const partnerViews: RecordViews = {
  input: 'partner',
  inputs: 'partners',
  ways: PartnerWays,
  row: PartnerRow,
  card: PartnerCard,
  label: PartnerLabel,
  inspector: PartnerInspector,
  looks: [PartnerLabel, PartnerHighlight, PartnerCard, PartnerTile],
};
