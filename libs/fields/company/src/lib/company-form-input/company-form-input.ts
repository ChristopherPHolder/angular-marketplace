import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { safeWebsite } from '@marketplace/toolkit/urls';
import { Company, readCompany } from '../company';

/** Company in the sell form. */
@Component({
  selector: 'field-company-form-input',
  imports: [FormField, Input, TextPipe],
  templateUrl: './company-form-input.html',
  styles: `
    :host {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 14em), 1fr));
      gap: calc(var(--space) * 3);
    }
  `,
})
export class CompanyFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Company | undefined, unknown>(undefined, {
    transform: readCompany,
  });
  readonly valueChange = output<Company | undefined>();

  /** Stays as it was typed for as long as it means the same. */
  protected readonly draft = linkedSignal<Company | undefined, Draft>({
    source: this.value,
    computation: (value, previous) =>
      previous && isSame(readDraftOf(previous.value), value)
        ? previous.value
        : {
            name: value?.name,
            registration: value?.registration,
            website: value?.website,
          },
  });

  protected readonly websiteProblem = computed(() => {
    const { website } = this.draft();
    return website && !safeWebsite(website)
      ? 'An address looks like www.example.com'
      : '';
  });

  protected change(changes: Draft): void {
    this.draft.update((draft) => ({ ...draft, ...changes }));
    this.valueChange.emit(readDraftOf(this.draft()));
  }
}

type Draft = Partial<Record<'name' | 'registration' | 'website', string>>;

const readDraftOf = (draft: Draft) => readCompany(draft);

const isSame = (one: unknown, other: unknown) =>
  JSON.stringify(one) === JSON.stringify(other);
