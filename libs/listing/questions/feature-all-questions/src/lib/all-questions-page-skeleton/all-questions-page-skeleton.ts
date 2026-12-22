import { Component } from '@angular/core';
import { QuestionSkeleton } from '@marketplace/entities/question/ui';

/** Keeps the place free while the list loads. */
@Component({
  selector: 'listing-all-questions-page-skeleton',
  imports: [QuestionSkeleton],
  template: `<entity-question-skeleton like="row" [count]="6" />`,
})
export class AllQuestionsPageSkeleton {}
