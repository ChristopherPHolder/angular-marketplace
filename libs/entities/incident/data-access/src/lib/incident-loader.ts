import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Incident } from '@marketplace/entities/incident/model';
import { IncidentRepository } from './incident-repository';

/** Loads incidents for a page, and follows what is asked for. */
@Service()
export class IncidentLoader extends KindLoader<Incident> {
  protected readonly repository = inject(IncidentRepository);
}
