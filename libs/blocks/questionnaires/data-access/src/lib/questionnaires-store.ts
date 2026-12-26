import { Service } from '@angular/core';
import { DomainStore } from '@marketplace/core/kinds/data-access';

/** Finds what the questionnaires of a page show. */
@Service()
export class QuestionnairesStore extends DomainStore {
  protected readonly domain = 'blocks/questionnaires';
}
