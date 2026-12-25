import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Case, CaseDraft } from '@marketplace/entities/case/model';
import {
  CaseLoader,
  CaseRepository,
} from '@marketplace/entities/case/data-access';
import { TaskLoader } from '@marketplace/entities/task/data-access';

/** Tickets that need more than the desk can give. */
@Service()
export class EscalationsStore extends KindStore<Case, CaseDraft> {
  protected readonly domain = 'helpdesk/escalations';
  protected readonly loader = inject(CaseLoader);
  protected readonly repository = inject(CaseRepository);
  protected override readonly moves = [
    'open',
    'waiting',
    'solved',
    'closed',
  ] as const;
  readonly tasks = moreOf(TaskLoader);
  readonly task = oneOf(TaskLoader);
}
