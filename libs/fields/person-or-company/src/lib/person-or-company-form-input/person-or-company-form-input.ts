import {
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { safeWebsite } from '@marketplace/toolkit/urls';
import {
  PersonOrCompany,
  readPersonOrCompany,
  whoIsIt,
} from '../person-or-company';

/** Person or company in the sell form. */
@Component({
  selector: 'field-person-or-company-form-input',
  imports: [FormField, Input, TextPipe],
  templateUrl: './person-or-company-form-input.html',
  styles: `
    :host {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 14em), 1fr));
      gap: calc(var(--space) * 3);
    }
  `,
})
export class PersonOrCompanyFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<PersonOrCompany | undefined, unknown>(undefined, {
    transform: readPersonOrCompany,
  });
  readonly valueChange = output<PersonOrCompany | undefined>();

  /** Stays as it was typed for as long as it means the same. */
  protected readonly draft = linkedSignal<PersonOrCompany | undefined, Draft>({
    source: this.value,
    computation: (value, previous) =>
      previous && isSame(readDraftOf(previous.value), value)
        ? previous.value
        : {
            name: value?.name,
            role: value?.role,
            photo: value?.photo,
            registration: value?.registration,
            website: value?.website,
          },
  });

  protected readonly who = computed(() => whoIsIt(this.attribute().settings));
  protected readonly listId = inject(UniqueIds).next('field-person-or-company');
  protected readonly websiteProblem = computed(() => {
    const { website } = this.draft();
    return website && !safeWebsite(website)
      ? 'An address looks like www.example.com'
      : '';
  });

  /** "nordlicht" and "Nordlicht" would be two brands in the filter. */
  protected tidy(): void {
    const name = this.draft().name?.trim() ?? '';
    const known = this.attribute().options?.find(
      (option) => option.toLowerCase() === name.toLowerCase(),
    );
    if (known && known !== name) this.change({ name: known });
  }

  protected change(changes: Draft): void {
    this.draft.update((draft) => ({ ...draft, ...changes }));
    this.valueChange.emit(readDraftOf(this.draft()));
  }
}

type Draft = Partial<
  Record<'name' | 'role' | 'photo' | 'registration' | 'website', string>
>;

const readDraftOf = (draft: Draft) => readPersonOrCompany(draft);

const isSame = (one: unknown, other: unknown) =>
  JSON.stringify(one) === JSON.stringify(other);
