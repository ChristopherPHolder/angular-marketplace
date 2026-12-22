import { Pipe, PipeTransform, inject } from '@angular/core';
import { TextValues } from '@marketplace/core/localization/util';
import { CompanyTexts } from './company-texts';

/**
 * A text that may name the company: `{{ 'Why {company} exists' | companyText }}`.
 * So what comes with the app already speaks about whoever runs it.
 */
@Pipe({ name: 'companyText', pure: false })
export class CompanyTextPipe implements PipeTransform {
  private readonly texts = inject(CompanyTexts);

  transform(english: string | undefined, values?: TextValues): string {
    return english ? this.texts.text(english, values) : '';
  }
}
