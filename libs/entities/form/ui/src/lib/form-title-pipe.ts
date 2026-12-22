import { Pipe, PipeTransform } from '@angular/core';
import { Form, formTitle } from '@marketplace/entities/form/model';

/** What it is called: `{{ form | formTitle }}`. Nothing while there is none. */
@Pipe({ name: 'formTitle' })
export class FormTitlePipe implements PipeTransform {
  transform(form: Form | null | undefined): string {
    return form ? formTitle(form) : '';
  }
}
