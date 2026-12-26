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
import { Texts } from '@marketplace/core/localization/util';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { Select, SelectOption } from '@marketplace/design-system/select';
import { checkPostcode } from '@marketplace/toolkit/validation';
import { countryOptions } from '@marketplace/fields/shared';
import { Address, readAddress } from '../address';

/** Address in the sell form. */
@Component({
  selector: 'field-address-form-input',
  imports: [FormField, Input, Select, TextPipe],
  templateUrl: './address-form-input.html',
  styles: `
    :host {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 14em), 1fr));
      gap: calc(var(--space) * 3);
    }
  `,
})
export class AddressFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Address | undefined, unknown>(undefined, {
    transform: readAddress,
  });
  readonly valueChange = output<Address | undefined>();

  private readonly texts = inject(Texts);

  /** Stays as it was typed for as long as it means the same. */
  protected readonly draft = linkedSignal<Address | undefined, Draft>({
    source: this.value,
    computation: (value, previous) =>
      previous && isSame(readDraftOf(previous.value), value)
        ? previous.value
        : {
            street: value?.street,
            extra: value?.extra,
            postcode: value?.postcode,
            town: value?.town,
            country: value?.country,
          },
  });

  protected readonly countries = computed<SelectOption[]>(() =>
    countryOptions(this.texts.language(), this.attribute().options),
  );
  /** Every country has postcodes of its own shape. */
  protected readonly postcodeProblem = computed(() => {
    const { postcode, country = '' } = this.draft();
    return postcode && !checkPostcode(postcode, country).valid
      ? 'This is not a postcode in this country'
      : '';
  });

  protected change(changes: Draft): void {
    this.draft.update((draft) => ({ ...draft, ...changes }));
    this.valueChange.emit(readDraftOf(this.draft()));
  }
}

type Draft = Partial<
  Record<'street' | 'extra' | 'postcode' | 'town' | 'country', string>
>;

const readDraftOf = (draft: Draft) => readAddress(draft);

const isSame = (one: unknown, other: unknown) =>
  JSON.stringify(one) === JSON.stringify(other);
