import { Answers, FormValues } from '@marketplace/core/forms/util';
import { Company, CompanyDraft } from '@marketplace/entities/company/model';

/** What a form about company starts with. */
export function companyAnswers(company: Company): FormValues {
  return {
    name: company.name,
    taxNumber: company.taxNumber,
    industry: company.industry,
    city: company.city,
    note: company.note,
  };
}

/** The other way around. What nobody is asked stays as it is. */
export function companyChangesFrom(values: FormValues): Partial<CompanyDraft> {
  const answers = new Answers(values);
  return {
    name: answers.text('name'),
    taxNumber: answers.has('taxNumber') ? answers.text('taxNumber') : undefined,
    industry: answers.choice('industry', 'health'),
    city: answers.text('city'),
    note: answers.has('note') ? answers.text('note') : undefined,
  };
}
