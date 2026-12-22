import { Component, computed, inject, input, output } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Chip } from '@marketplace/design-system/chip';
import { Combobox, ComboboxOption } from '@marketplace/design-system/combobox';
import { toggleItem } from '@marketplace/toolkit/collections';
import { languageOptions, readLanguage } from '../language';
import { LanguagePipe } from '../language-pipe';

/** Language in the sell form. */
@Component({
  selector: 'field-language-form-input',
  imports: [Chip, Combobox, LanguagePipe, TextPipe],
  template: `
    @for (one of value() ?? []; track one) {
      <ds-chip
        [removeLabel]="'Remove {name}' | text: { name: (one | language) }"
        (removed)="toggle(one)"
        >{{ one | language }}</ds-chip
      >
    }
    <!-- It finds the next one, so it is emptied after every choice. -->
    <ds-combobox
      #finder
      [label]="attribute().label | text"
      [placeholder]="'Type to find one' | text"
      [emptyLabel]="'No language has this name' | text"
      [options]="left()"
      (valueChange)="toggle($event); finder.value.set('')"
    />
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 2);
    }
    ds-combobox {
      flex-basis: 100%;
      min-inline-size: 0;
    }
  `,
})
export class LanguageFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[] | undefined, unknown>(undefined, {
    transform: readLanguage,
  });
  readonly valueChange = output<readonly string[] | undefined>();

  private readonly texts = inject(Texts);

  protected readonly left = computed<ComboboxOption[]>(() => {
    const chosen = this.value() ?? [];
    return languageOptions(
      this.texts.language(),
      this.attribute().options,
    ).filter(({ value }) => !chosen.includes(value));
  });

  protected toggle(one: string): void {
    if (!one) return;
    const next = toggleItem(this.value() ?? [], one);
    this.valueChange.emit(next.length ? next : undefined);
  }
}
