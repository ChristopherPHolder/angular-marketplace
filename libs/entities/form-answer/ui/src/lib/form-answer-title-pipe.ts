import { Pipe, PipeTransform } from '@angular/core';
import {
  FormAnswer,
  formAnswerTitle,
} from '@marketplace/entities/form-answer/model';

/** What it is called: `{{ formAnswer | formAnswerTitle }}`. Nothing while there is none. */
@Pipe({ name: 'formAnswerTitle' })
export class FormAnswerTitlePipe implements PipeTransform {
  transform(formAnswer: FormAnswer | null | undefined): string {
    return formAnswer ? formAnswerTitle(formAnswer) : '';
  }
}
