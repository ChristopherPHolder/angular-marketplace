import { Pipe, PipeTransform } from '@angular/core';
import { Company, companyTitle } from '@marketplace/entities/company/model';

/** What it is called: `{{ company | companyTitle }}`. Nothing while there is none. */
@Pipe({ name: 'companyTitle' })
export class CompanyTitlePipe implements PipeTransform {
  transform(company: Company | null | undefined): string {
    return company ? companyTitle(company) : '';
  }
}
