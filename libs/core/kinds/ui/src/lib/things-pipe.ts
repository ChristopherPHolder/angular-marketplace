import { Pipe, PipeTransform, inject } from '@angular/core';
import { Kind } from '@marketplace/core/kinds/util';
import { Texts } from '@marketplace/core/localization/util';

/** What several are called inside of a sentence: `{{ 'No {things} here' | text: { things: kind | things } }}`. */
@Pipe({ name: 'things', pure: false })
export class ThingsPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform({ labelMany }: Pick<Kind, 'labelMany'>): string {
    return this.texts.inSentence(labelMany);
  }
}
