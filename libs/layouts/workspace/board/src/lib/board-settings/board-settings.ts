import { Component, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Switch } from '@marketplace/design-system/switch';
import { DEFAULTS, readOptions } from '../board-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-workspace-board-settings',
  imports: [Switch, TextPipe],
  templateUrl: './board-settings.html',
  styles: ':host { display: grid; gap: calc(var(--space) * 4); }',
})
export class BoardSettings {
  readonly options = input(DEFAULTS, { transform: readOptions });
  readonly optionsChange = output<Options>();

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
