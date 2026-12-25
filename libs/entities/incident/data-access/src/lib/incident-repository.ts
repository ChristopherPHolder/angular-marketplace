import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Incident,
  IncidentDraft,
  INCIDENT_KIND,
} from '@marketplace/entities/incident/model';

/** The incidents of the current market, from our own backend. */
@Service()
export class IncidentRepository extends KindRepository<
  Incident,
  IncidentDraft
> {
  readonly kind = INCIDENT_KIND;
}
