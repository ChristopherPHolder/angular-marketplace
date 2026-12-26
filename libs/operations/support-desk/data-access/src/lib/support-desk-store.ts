import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Case, CaseDraft } from '@marketplace/entities/case/model';
import {
  CaseLoader,
  CaseRepository,
} from '@marketplace/entities/case/data-access';
import { PeopleStore } from '@marketplace/operations/people/data-access';
import { ConversationLoader } from '@marketplace/entities/conversation/data-access';

/** Helping people. */
@Service()
export class SupportDeskStore extends KindStore<Case, CaseDraft> {
  protected readonly domain = 'operations/support-desk';
  protected readonly loader = inject(CaseLoader);
  protected readonly repository = inject(CaseRepository);
  protected override readonly moves = [
    'open',
    'waiting',
    'solved',
    'closed',
  ] as const;
  protected override readonly hears = ['case.opened'];
  protected override readonly leavesTracesIn = [inject(PeopleStore)];
  protected override readonly tells = [
    {
      on: 'send',
      topic: 'case.answered',
      text: 'We answered your question',
      tone: 'success',
    },
  ] as const;
  readonly conversations = moreOf(ConversationLoader);
  readonly conversation = oneOf(ConversationLoader);
}
