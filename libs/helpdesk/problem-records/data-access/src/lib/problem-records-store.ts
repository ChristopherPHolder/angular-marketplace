import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Incident, IncidentDraft } from '@marketplace/entities/incident/model';
import {
  IncidentLoader,
  IncidentRepository,
} from '@marketplace/entities/incident/data-access';
import { CaseLoader } from '@marketplace/entities/case/data-access';

/** One fault behind many tickets. */
@Service()
export class ProblemRecordsStore extends KindStore<Incident, IncidentDraft> {
  protected readonly domain = 'helpdesk/problem-records';
  protected readonly loader = inject(IncidentLoader);
  protected readonly repository = inject(IncidentRepository);
  protected override readonly moves = ['working', 'resolved'] as const;
  readonly cases = moreOf(CaseLoader);
  readonly supportCase = oneOf(CaseLoader);
}
