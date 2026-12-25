import { Pipe, PipeTransform, inject } from '@angular/core';
import {
  KindField,
  Thing,
  valueOf,
  writeValue,
} from '@marketplace/core/kinds/util';
import { Texts } from '@marketplace/core/localization/util';

/** What stands in a field: `{{ order | kindValue: field }}`. Empty when nothing does. */
@Pipe({ name: 'kindValue', pure: false })
export class KindValuePipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(one: Thing, field: KindField, unit?: 'long' | 'short'): string {
    return writeValue(this.texts, field, valueOf(one, field.name), unit);
  }
}
