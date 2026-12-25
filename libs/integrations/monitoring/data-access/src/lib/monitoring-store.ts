import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Incident, IncidentDraft } from '@marketplace/entities/incident/model';
import {
  IncidentLoader,
  IncidentRepository,
} from '@marketplace/entities/incident/data-access';
import { MetricLoader } from '@marketplace/entities/metric/data-access';

/** Alerts about integrations. */
@Service()
export class MonitoringStore extends KindStore<Incident, IncidentDraft> {
  protected readonly domain = 'integrations/monitoring';
  protected readonly loader = inject(IncidentLoader);
  protected readonly repository = inject(IncidentRepository);
  protected override readonly moves = ['working', 'resolved'] as const;
  readonly metrics = moreOf(MetricLoader);
  readonly metric = oneOf(MetricLoader);
}
