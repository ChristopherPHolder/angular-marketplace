import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Recall,
  RecallDraft,
  RECALL_KIND,
} from '@marketplace/entities/recall/model';

/** The recalls of the current market, from our own backend. */
@Service()
export class RecallRepository extends KindRepository<Recall, RecallDraft> {
  readonly kind = RECALL_KIND;
}
