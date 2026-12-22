import { Component, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { Select } from '@marketplace/design-system/select';
import { DEFAULTS, readOptions } from '../sticky-summary-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-details-sticky-summary-settings',
  imports: [FormField, Select, TextPipe],
  templateUrl: './sticky-summary-settings.html',
  styles: ':host { display: grid; gap: calc(var(--space) * 4); }',
})
export class StickySummarySettings {
  readonly options = input(DEFAULTS, { transform: readOptions });
  readonly optionsChange = output<Options>();

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
