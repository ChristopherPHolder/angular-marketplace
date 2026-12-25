import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Incident, IncidentDraft } from '@marketplace/entities/incident/model';
import {
  IncidentLoader,
  IncidentRepository,
} from '@marketplace/entities/incident/data-access';
import { DocumentLoader } from '@marketplace/entities/document/data-access';

/** Leaks, fires, break-ins and the like. */
@Service()
export class BuildingIncidentsStore extends KindStore<Incident, IncidentDraft> {
  protected readonly domain = 'facilities/building-incidents';
  protected readonly loader = inject(IncidentLoader);
  protected readonly repository = inject(IncidentRepository);
  protected override readonly moves = ['working', 'resolved'] as const;
  readonly documents = moreOf(DocumentLoader);
  readonly document = oneOf(DocumentLoader);
}
