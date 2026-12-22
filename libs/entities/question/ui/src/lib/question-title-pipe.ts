import { Pipe, PipeTransform } from '@angular/core';
import { Question, questionTitle } from '@marketplace/entities/question/model';

/** What it is called: `{{ question | questionTitle }}`. Nothing while there is none. */
@Pipe({ name: 'questionTitle' })
export class QuestionTitlePipe implements PipeTransform {
  transform(question: Question | null | undefined): string {
    return question ? questionTitle(question) : '';
  }
}
