import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { IncidentSource } from '@marketplace/entities/incident/contract';
import {
  Incident,
  IncidentDraft,
  canIncidentBecome,
  incidentTitle,
  selectIncidents,
  incidentProblem,
} from '@marketplace/entities/incident/model';

import { IncidentRecord, makeIncidents } from './make-incidents';

/** Incidents that live in memory. What people change stays until the server stops. */
export function createDemoIncidentSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): IncidentSource {
  const demo = connection.market(market);

  const settle = (item: IncidentRecord): Incident => ({
    ...item,
    reporterName: demo.nameOf('user', item.reporterId),
    assigneeName: item.assigneeId
      ? demo.nameOf('user', item.assigneeId)
      : undefined,
  });
  const table = demo.table<Incident>(
    'incident',
    incidentTitle,
    (start, chance) => makeIncidents(start, chance).map(settle),
  );

  return demoSource<Incident, IncidentDraft, IncidentRecord>({
    label: 'incident',
    table,
    select: selectIncidents,
    begin: (draft, id) => ({ status: 'open', ...draft, id }),
    settle,

    canBecome: canIncidentBecome,
    problem: (after) => incidentProblem(after),
  });
}
