import { Pipe, PipeTransform, inject } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Texts } from '@marketplace/core/localization/util';
import { gradeOn, scaleOf } from './grade';

/** The grade as the market writes it: `a++` is `A++`. */
@Pipe({ name: 'onScale', pure: false })
export class OnScalePipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(
    value: string | undefined,
    attribute: Pick<AttributeDefinition, 'options' | 'settings'>,
  ): string {
    if (value === undefined) return '';

    return this.texts.text(gradeOn(scaleOf(attribute), value) ?? '');
  }
}
