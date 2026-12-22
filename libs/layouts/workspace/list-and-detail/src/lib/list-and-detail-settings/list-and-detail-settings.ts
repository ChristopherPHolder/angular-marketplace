import { Component, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { Select } from '@marketplace/design-system/select';
import { Switch } from '@marketplace/design-system/switch';
import { DEFAULTS, readOptions } from '../list-and-detail-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-workspace-list-and-detail-settings',
  imports: [FormField, Select, Switch, TextPipe],
  templateUrl: './list-and-detail-settings.html',
  styles: ':host { display: grid; gap: calc(var(--space) * 4); }',
})
export class ListAndDetailSettings {
  readonly options = input(DEFAULTS, { transform: readOptions });
  readonly optionsChange = output<Options>();

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
