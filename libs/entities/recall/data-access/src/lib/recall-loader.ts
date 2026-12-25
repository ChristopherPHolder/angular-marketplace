import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Recall } from '@marketplace/entities/recall/model';
import { RecallRepository } from './recall-repository';

/** Loads recalls for a page, and follows what is asked for. */
@Service()
export class RecallLoader extends KindLoader<Recall> {
  protected readonly repository = inject(RecallRepository);
}
