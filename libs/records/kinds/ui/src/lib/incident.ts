import {
  IncidentCard,
  IncidentHighlight,
  IncidentInspector,
  IncidentLabel,
  IncidentRow,
  IncidentTile,
  IncidentWays,
} from '@marketplace/entities/incident/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws incidents. */
export const incidentViews: RecordViews = {
  input: 'incident',
  inputs: 'incidents',
  ways: IncidentWays,
  row: IncidentRow,
  card: IncidentCard,
  label: IncidentLabel,
  inspector: IncidentInspector,
  looks: [IncidentLabel, IncidentHighlight, IncidentCard, IncidentTile],
};
