import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Question, QuestionDraft } from '@marketplace/entities/question/model';
import {
  QuestionLoader,
  QuestionRepository,
} from '@marketplace/entities/question/data-access';
import { MembersStore } from '@marketplace/community/members/data-access';

/** People who really know. */
@Service()
export class ExpertsStore extends KindStore<Question, QuestionDraft> {
  protected readonly domain = 'community/experts';
  protected readonly loader = inject(QuestionLoader);
  protected readonly repository = inject(QuestionRepository);
  protected override readonly leavesTracesIn = [inject(MembersStore)];
}
