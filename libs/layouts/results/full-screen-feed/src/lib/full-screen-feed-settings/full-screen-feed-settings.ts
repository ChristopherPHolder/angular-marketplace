import { Component, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Switch } from '@marketplace/design-system/switch';
import { DEFAULTS, readOptions } from '../full-screen-feed-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-results-full-screen-feed-settings',
  imports: [Switch, TextPipe],
  templateUrl: './full-screen-feed-settings.html',
  styles: ':host { display: grid; gap: calc(var(--space) * 4); }',
})
export class FullScreenFeedSettings {
  readonly options = input(DEFAULTS, { transform: readOptions });
  readonly optionsChange = output<Options>();

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
