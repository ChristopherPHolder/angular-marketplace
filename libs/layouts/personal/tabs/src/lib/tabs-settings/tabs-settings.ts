import { Component, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { Select } from '@marketplace/design-system/select';
import { DEFAULTS, readOptions } from '../tabs-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-personal-tabs-settings',
  imports: [FormField, Select, TextPipe],
  templateUrl: './tabs-settings.html',
  styles: ':host { display: grid; gap: calc(var(--space) * 4); }',
})
export class TabsSettings {
  readonly options = input(DEFAULTS, { transform: readOptions });
  readonly optionsChange = output<Options>();

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
