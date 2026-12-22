import { Component, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { Slider } from '@marketplace/design-system/slider';
import { Switch } from '@marketplace/design-system/switch';
import { DEFAULTS, readOptions } from '../split-screen-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-frame-split-screen-settings',
  imports: [FormField, Slider, Switch, TextPipe],
  templateUrl: './split-screen-settings.html',
  styles: ':host { display: grid; gap: calc(var(--space) * 4); }',
})
export class SplitScreenSettings {
  readonly options = input(DEFAULTS, { transform: readOptions });
  readonly optionsChange = output<Options>();

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
