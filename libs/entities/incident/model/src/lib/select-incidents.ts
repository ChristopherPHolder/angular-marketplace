import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Incident } from './incident';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_INCIDENT_SORT = '-startedAt';

/** The words one is found by. */
export function incidentWords(incident: Incident): string {
  return [incident.title, incident.summary, incident.assigneeName]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectIncidents(
  incidents: readonly Incident[],
  {
    text = '',
    sort = STANDARD_INCIDENT_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Incident> {
  const { items, total } = searchWithin(
    incidents,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: incidentWords, values: (incident) => ({ ...incident }), pageSize },
  );
  return { items, total, page, pageSize };
}
