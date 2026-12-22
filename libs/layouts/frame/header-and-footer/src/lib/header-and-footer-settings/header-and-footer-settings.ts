import { Component, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { Select } from '@marketplace/design-system/select';
import { Switch } from '@marketplace/design-system/switch';
import { DEFAULTS, readOptions } from '../header-and-footer-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-frame-header-and-footer-settings',
  imports: [FormField, Select, Switch, TextPipe],
  templateUrl: './header-and-footer-settings.html',
  styles: ':host { display: grid; gap: calc(var(--space) * 4); }',
})
export class HeaderAndFooterSettings {
  readonly options = input(DEFAULTS, { transform: readOptions });
  readonly optionsChange = output<Options>();

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
