import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { siteName } from '@marketplace/toolkit/urls';
import { WebLink } from './link';

/** Its label, or the part of the address people recognize. */
@Pipe({ name: 'linkText', pure: false })
export class LinkTextPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: WebLink | undefined): string {
    if (value === undefined) return '';

    return value.label ? this.texts.text(value.label) : siteName(value.url);
  }
}
