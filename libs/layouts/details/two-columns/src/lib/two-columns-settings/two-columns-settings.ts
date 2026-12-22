import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readTwoColumnsOptions } from '../two-columns-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-details-two-columns-settings',
  imports: [TextPipe],
  templateUrl: './two-columns-settings.html',
  styleUrl: './two-columns-settings.scss',
})
export class TwoColumnsSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readTwoColumnsOptions(this.options()),
  );

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
