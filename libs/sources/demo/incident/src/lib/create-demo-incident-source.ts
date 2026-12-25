import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Incident,
  INCIDENT_KIND,
  IncidentDraft,
  incidentProblem,
} from '@marketplace/entities/incident/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { IncidentRecord, makeIncidents } from './make-incidents';

/** Incidents that live in memory. What people change stays until the server stops. */
export function createDemoIncidentSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Incident, IncidentDraft> {
  const demo = connection.market(market);

  const settle = (item: IncidentRecord): Incident => ({
    ...item,
    reporterName: demo.nameOf('user', item.reporterId),
    assigneeName: item.assigneeId
      ? demo.nameOf('user', item.assigneeId)
      : undefined,
  });
  const table = demo.tableOf(INCIDENT_KIND, makeIncidents, settle);

  return demoSource<Incident, IncidentDraft, IncidentRecord>({
    kind: INCIDENT_KIND,
    table,
    begin: (draft, id) => ({ status: 'open', ...draft, id }),
    settle,
    problem: (after) => incidentProblem(after),
  });
}
