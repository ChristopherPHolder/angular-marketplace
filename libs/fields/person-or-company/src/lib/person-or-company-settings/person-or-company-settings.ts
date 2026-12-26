import { Component, computed, inject } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { FormField } from '@marketplace/design-system/form-field';
import { Select, SelectOption } from '@marketplace/design-system/select';
import {
  FieldSettings,
  OptionsSetting,
  UsageSettings,
} from '@marketplace/fields/shared';
import { whoIsIt } from '../person-or-company';

/** Person or company in the studio, where a market sets up its catalog. */
@Component({
  selector: 'field-person-or-company-settings',
  imports: [FormField, OptionsSetting, Select, TextPipe, UsageSettings],
  templateUrl: './person-or-company-settings.html',
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
    }
  `,
})
export class PersonOrCompanySettings extends FieldSettings {
  private readonly texts = inject(Texts);

  protected readonly who = computed(() => whoIsIt(this.settings().settings));
  protected readonly kinds = computed<readonly SelectOption[]>(() => [
    { value: 'person', label: this.texts.text('A person') },
    { value: 'company', label: this.texts.text('A company') },
    { value: 'brand', label: this.texts.text('A brand') },
  ]);
}
