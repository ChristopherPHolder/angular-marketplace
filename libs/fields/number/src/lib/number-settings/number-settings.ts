import { Component, computed, inject } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { Select, SelectOption } from '@marketplace/design-system/select';
import { FieldSettings, UsageSettings } from '@marketplace/fields/shared';
import { formatOf } from '../number';

/** Number in the studio, where a market sets up its catalog. */
@Component({
  selector: 'field-number-settings',
  imports: [FormField, Input, Select, TextPipe, UsageSettings],
  templateUrl: './number-settings.html',
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
    }
  `,
})
export class NumberSettings extends FieldSettings {
  private readonly texts = inject(Texts);

  protected readonly format = computed(() =>
    formatOf(this.settings().settings),
  );
  protected readonly formats = computed<readonly SelectOption[]>(() => [
    { value: 'plain', label: this.texts.text('Any number') },
    { value: 'count', label: this.texts.text('How many there are') },
    { value: 'percent', label: this.texts.text('Percent') },
    { value: 'year', label: this.texts.text('A year') },
  ]);
}
