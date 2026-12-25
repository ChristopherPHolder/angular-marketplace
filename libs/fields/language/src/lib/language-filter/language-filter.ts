import { Component, computed, inject, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
} from '@marketplace/core/catalog/util';
import { Choices, readChosen } from '@marketplace/fields/shared';
import { COMMON_LANGUAGES, writeLanguage } from '../language';
import { Texts } from '@marketplace/core/localization/util';

/** Language beside the search results. */
@Component({
  selector: 'field-language-filter',
  imports: [Choices],
  template: `<field-choices
    [label]="attribute().label"
    [options]="options()"
    [few]="6"
    [write]="write"
    [value]="value()"
    (chosen)="valueChange.emit($event)"
  />`,
})
export class LanguageFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[], unknown>([], {
    transform: readChosen,
  });
  readonly valueChange = output<FilterValue | undefined>();

  private readonly texts = inject(Texts);
  protected readonly options = computed(
    () => this.attribute().options ?? COMMON_LANGUAGES,
  );
  protected readonly write = (code: string): string =>
    writeLanguage(code, this.texts.language());
}
