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
import { formatOf } from '../text';

/** Text in the studio, where a market sets up its catalog. */
@Component({
  selector: 'field-text-settings',
  imports: [FormField, OptionsSetting, Select, TextPipe, UsageSettings],
  templateUrl: './text-settings.html',
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
    }
  `,
})
export class TextSettings extends FieldSettings {
  private readonly texts = inject(Texts);

  protected readonly format = computed(() =>
    formatOf(this.settings().settings),
  );
  protected readonly formats = computed<readonly SelectOption[]>(() => [
    { value: 'line', label: this.texts.text('A few words') },
    { value: 'long', label: this.texts.text('Several paragraphs') },
    { value: 'code', label: this.texts.text('A number nobody should copy') },
  ]);
}
