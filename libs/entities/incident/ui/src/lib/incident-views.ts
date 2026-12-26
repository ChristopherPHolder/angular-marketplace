import { KindViews } from '@marketplace/core/kinds/util';
import { Incident, INCIDENT_KIND } from '@marketplace/entities/incident/model';
import { IncidentHighlight } from './incident-highlight/incident-highlight';

/** What only incidents have, for the views and pages that all kinds share. */
export const INCIDENT_VIEWS: KindViews<Incident> = {
  kind: INCIDENT_KIND,
  highlight: IncidentHighlight,
};
