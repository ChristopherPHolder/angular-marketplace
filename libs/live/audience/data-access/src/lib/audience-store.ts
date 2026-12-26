import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Question, QuestionDraft } from '@marketplace/entities/question/model';
import {
  QuestionLoader,
  QuestionRepository,
} from '@marketplace/entities/question/data-access';
import { LiveShowLoader } from '@marketplace/entities/live-show/data-access';

/** What viewers want to know. */
@Service()
export class AudienceStore extends KindStore<Question, QuestionDraft> {
  protected readonly domain = 'live/audience';
  protected readonly loader = inject(QuestionLoader);
  protected readonly repository = inject(QuestionRepository);
  readonly liveShows = moreOf(LiveShowLoader);
  readonly liveShow = oneOf(LiveShowLoader);
}
