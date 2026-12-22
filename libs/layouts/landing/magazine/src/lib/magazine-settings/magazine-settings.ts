import { Component, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { Select } from '@marketplace/design-system/select';
import { DEFAULTS, readOptions } from '../magazine-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-landing-magazine-settings',
  imports: [FormField, Input, Select, TextPipe],
  templateUrl: './magazine-settings.html',
  styles: ':host { display: grid; gap: calc(var(--space) * 4); }',
})
export class MagazineSettings {
  readonly options = input(DEFAULTS, { transform: readOptions });
  readonly optionsChange = output<Options>();

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
