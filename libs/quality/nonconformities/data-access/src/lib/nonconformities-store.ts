import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Incident, IncidentDraft } from '@marketplace/entities/incident/model';
import {
  IncidentLoader,
  IncidentRepository,
} from '@marketplace/entities/incident/data-access';
import { ItemLoader } from '@marketplace/entities/item/data-access';

/** Goods that do not meet the standard. */
@Service()
export class NonconformitiesStore extends KindStore<Incident, IncidentDraft> {
  protected readonly domain = 'quality/nonconformities';
  protected readonly loader = inject(IncidentLoader);
  protected readonly repository = inject(IncidentRepository);
  protected override readonly moves = ['working', 'resolved'] as const;
  readonly items = moreOf(ItemLoader);
  readonly item = oneOf(ItemLoader);
}
